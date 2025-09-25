// ../JavaScript/firestore.js
import { db, auth } from "../ServerSideJS/Connection.js";
import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  setDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Save User Profile
export async function saveUserProfile(uid, username, email) {
  try {
    await setDoc(doc(db, "users", uid), {
      username,
      email,
      createdAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error saving user profile:", error);
  }
}

// Create Post
export async function createPostOrComment(content) {
  const user = auth.currentUser;
  if (!user) {
    alert("You must be logged in to post!");
    return;
  }

  await addDoc(collection(db, "posts"), {
    content,
    uid: user.uid,
    email: user.email,
    createdAt: serverTimestamp()
  });
}

// Add Comment
export async function addComment(postId, content) {
  const user = auth.currentUser;
  if (!user) {
    alert("You must be logged in to comment!");
    return;
  }

  await addDoc(collection(db, "posts", postId, "comments"), {
    content,
    uid: user.uid,
    email: user.email,
    createdAt: serverTimestamp()
  });
}

// Delete Post
export async function deletePost(postId, postUid) {
  const user = auth.currentUser;
  if (!user || user.uid !== postUid) {
    alert("You can only delete your own posts.");
    return;
  }
  await deleteDoc(doc(db, "posts", postId));
}

// Delete Comment
export async function deleteComment(postId, commentId, commentUid) {
  const user = auth.currentUser;
  if (!user || user.uid !== commentUid) {
    alert("You can only delete your own comments.");
    return;
  }
  await deleteDoc(doc(db, "posts", postId, "comments", commentId));
}
