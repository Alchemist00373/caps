// ../JavaScript/communityHandler.js
import { createPostOrComment, addComment, deletePost, deleteComment } from "./firestore.js";
import { db, auth } from "../firebasesrc/firebaseConfig.js";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const form = document.getElementById("postForm");
const textarea = document.getElementById("postContent");
const postsList = document.getElementById("postsList");

// Username Cache
const userCache = {};
async function getUsername(uid, email) {
  if (!uid) return email || "Anonymous";
  if (userCache[uid]) return userCache[uid];

  try {
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      const username = userDoc.data().username;
      userCache[uid] = username;
      return username;
    }
  } catch (err) {
    console.error("Error fetching username:", err);
  }
  return email || "Anonymous";
}

// Handle New Post
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const content = textarea.value.trim();
    if (!content) {
      alert("Please enter some text before posting.");
      return;
    }
    await createPostOrComment(content);
    textarea.value = "";
  });
}

// Real-time Listener for Posts + Comments
if (postsList) {
  const postsQuery = query(collection(db, "posts"), orderBy("createdAt", "desc"));

  onSnapshot(postsQuery, async (snapshot) => {
    postsList.innerHTML = "";

    for (const docSnap of snapshot.docs) {
      const post = docSnap.data();
      const postId = docSnap.id;
      const username = await getUsername(post.uid, post.email);

      const li = document.createElement("li");
      li.innerHTML = `
        <p><strong>${username}:</strong></p>
        <p>${post.content}</p>
        <small>${post.createdAt?.toDate().toLocaleString() || "Just now"}</small>
        
        <form class="commentForm" data-postid="${postId}">
          <input type="text" class="commentInput" placeholder="Write a comment..."/>
          <button type="submit">Comment</button>
        </form>
        <ul class="commentsList" id="comments-${postId}"></ul>
        <hr>
      `;

      // Delete Post Button
      if (auth.currentUser && auth.currentUser.uid === post.uid) {
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Post";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", async () => {
          if (confirm("Delete this post?")) {
            await deletePost(postId, post.uid);
          }
        });
        li.appendChild(deleteBtn);
      }

      postsList.appendChild(li);

      // Comment Form
      const commentForm = li.querySelector(".commentForm");
      const commentInput = li.querySelector(".commentInput");
      commentForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const content = commentInput.value.trim();
        if (!content) return;
        await addComment(postId, content);
        commentInput.value = "";
      });

      // Real-time Comments
      const commentsQuery = query(
        collection(db, "posts", postId, "comments"),
        orderBy("createdAt", "asc")
      );
      const commentsList = li.querySelector(`#comments-${postId}`);

      onSnapshot(commentsQuery, async (commentSnap) => {
        commentsList.innerHTML = "";
        for (const commentDoc of commentSnap.docs) {
          const comment = commentDoc.data();
          const commentId = commentDoc.id;
          const commentUsername = await getUsername(comment.uid, comment.email);

          const cLi = document.createElement("li");
          cLi.innerHTML = `
            <p><strong>${commentUsername}:</strong> ${comment.content}</p>
            <small>${comment.createdAt?.toDate().toLocaleString() || "Just now"}</small>
          `;

          // Delete Comment Button
          if (auth.currentUser && auth.currentUser.uid === comment.uid) {
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete Comment";
            deleteBtn.classList.add("delete-btn");
            deleteBtn.addEventListener("click", async () => {
              if (confirm("Delete this comment?")) {
                await deleteComment(postId, commentId, comment.uid);
              }
            });
            cLi.appendChild(deleteBtn);
          }

          commentsList.appendChild(cLi);
        }
      });
    }
  });
}
