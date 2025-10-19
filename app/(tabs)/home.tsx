import React, { useEffect, useState } from "react";
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { usePostStore, Post } from "../store/postStore";
import { Heart } from "lucide-react-native";

export default function Home() {
  const { posts, getAllPosts, likePost, addComment, searchPosts } = usePostStore();
  const [query, setQuery] = useState("");
  const [commentText, setCommentText] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    getAllPosts();
  }, []);

  const displayedPosts = query ? searchPosts(query) : posts;

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search posts..."
        value={query}
        onChangeText={setQuery}
      />

      <FlatList
        data={displayedPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.postContainer}>
            {/* User info */}
            <View style={styles.userRow}>
              <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
              <Text style={styles.userName}>{item.user.name}</Text>
            </View>

            {/* Post text */}
            <Text style={styles.postText}>{item.text}</Text>

            {/* Post image */}
            {item.image && <Image source={{ uri: item.image }} style={styles.postImage} />}

            {/* Actions */}
            <View style={styles.actionsRow}>
              <TouchableOpacity onPress={() => likePost(item.id)} style={styles.likeButton}>
                <Heart color={item.liked ? "red" : "gray"} width={24} height={24} />
                <Text style={{ marginLeft: 5 }}>{item.likes}</Text>
              </TouchableOpacity>
            </View>

            {/* Comment Input */}
            <View style={styles.commentRow}>
              <TextInput
                style={styles.commentInput}
                placeholder="Write a comment..."
                value={commentText[item.id] || ""}
                onChangeText={(text) => setCommentText({ ...commentText, [item.id]: text })}
              />
              <TouchableOpacity
                style={styles.commentButton}
                onPress={() => {
                  if (commentText[item.id]?.trim()) {
                    addComment(item.id, commentText[item.id]);
                    setCommentText({ ...commentText, [item.id]: "" });
                  }
                }}
              >
                <Text style={{ color: "#fff" }}>Comment</Text>
              </TouchableOpacity>
            </View>

            {/* Comments List */}
            {item.comments.length > 0 && (
              <View style={styles.commentsContainer}>
                {item.comments.map((c) => (
                  <View key={c.id} style={styles.commentCard}>
                    <Text style={styles.commentUser}>{item.user.name}</Text>
                    <Text style={styles.commentText}>{c.text}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchInput: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 10 },
  postContainer: { borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 10, marginBottom: 15, backgroundColor: "#fff" },
  userRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  userName: { fontWeight: "bold" },
  postText: { marginBottom: 5 },
  postImage: { width: "100%", height: 200, borderRadius: 10, marginBottom: 5 },
  actionsRow: { flexDirection: "row", marginBottom: 5 },
  likeButton: { flexDirection: "row", alignItems: "center" },
  commentRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  commentInput: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 5 },
  commentButton: { backgroundColor: "#4bc0e3", padding: 8, borderRadius: 8, marginLeft: 5 },
  commentsContainer: { marginTop: 5 },
  commentCard: { backgroundColor: "#f0f2f5", padding: 8, borderRadius: 8, marginTop: 5, borderWidth: 1, borderColor: "#ddd" },
  commentUser: { fontWeight: "700", marginBottom: 3, fontSize: 12 },
  commentText: { fontSize: 12, color: "#333" },
});
