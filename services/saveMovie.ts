// lib/saveMovie.ts
import { databases } from "../lib/appWrite.config"; // your Appwrite client

const DATABASE_ID = "68bde27b00337d2ebea3"; // Appwrite database ID
const COLLECTION_ID = "saved_movies"; // Collection ID

export const saveMovie = async (
  user: any,
  movie: { id: string; title: string; poster?: string }
) => {
  if (!user) throw new Error("User not logged in");

  try {
    await databases.createDocument(
      DATABASE_ID,
      COLLECTION_ID,
      "unique()", // auto-generated document ID
      {
        movieId: movie.id,
        title: movie.title,
        poster: movie.poster || "",
        userId: user.$id,
      },
      ["user:" + user.$id], // read permissions
      ["user:" + user.$id]  // write permissions
    );
    console.log("Movie saved successfully!");
  } catch (error) {
    console.log("Error saving movie:", error);
  }
};
