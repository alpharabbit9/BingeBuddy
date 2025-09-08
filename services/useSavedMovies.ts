import { useAuth } from "@/Context/AuthContext";
import { useEffect, useState } from "react";
import { databases } from "../lib/appWrite.config";

const DATABASE_ID = "68bde27b00337d2ebea3";
const COLLECTION_ID = "saved_movies";

export const useSavedMovies = () => {
  const { user } = useAuth();
  const [savedMovies, setSavedMovies] = useState([]);

  useEffect(() => {
    const fetchSavedMovies = async () => {
      if (!user) return;

      try {
        const response = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
          `userId=${user.$id}`
        ]);
        setSavedMovies(response.documents);
      } catch (error) {
        console.log("Error fetching saved movies:", error);
      }
    };

    fetchSavedMovies();
  }, [user]);

  return savedMovies;
};
