 
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';

// Dummy movie data
const dummyMovies = [
  {
    id: 1,
    title: "The Dark Knight",
    year: "2008",
    genre: "Action, Crime, Drama",
    rating: "9.0",
    
    dateAdded: "2024-01-15"
  },
  {
    id: 2,
    title: "Inception",
    year: "2010",
    genre: "Action, Sci-Fi, Thriller",
    rating: "8.8",
    
    dateAdded: "2024-01-20"
  },
  {
    id: 3,
    title: "Interstellar",
    year: "2014",
    genre: "Adventure, Drama, Sci-Fi",
    rating: "8.6",
    
    dateAdded: "2024-02-05"
  },
  {
    id: 4,
    title: "The Matrix",
    year: "1999",
    genre: "Action, Sci-Fi",
    rating: "8.7",
    
    dateAdded: "2024-02-10"
  },
  {
    id: 5,
    title: "Pulp Fiction",
    year: "1994",
    genre: "Crime, Drama",
    rating: "8.9",
    
    dateAdded: "2024-02-15"
  },
  {
    id: 6,
    title: "The Godfather",
    year: "1972",
    genre: "Crime, Drama",
    rating: "9.2",
    
    dateAdded: "2024-02-20"
  }
];

// const {user , checkAuth} = useAuth()

export default function Saved() {
  const [movies, setMovies] = useState(dummyMovies);

  const handleDelete = (movieId: number) => {
    Alert.alert(
      "Delete Movie",
      "Are you sure you want to remove this movie from your saved list?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setMovies(prev => prev.filter(movie => movie.id !== movieId));
          }
        }
      ]
    );
  };

  const handleUpdate = (movieId: number) => {
    // Placeholder for update functionality - you can expand this
    Alert.alert(
      "Update Movie",
      "Update functionality can be implemented here",
      [
        { text: "Cancel", style: "cancel" },
        { text: "OK" }
      ]
    );
  };

  const renderMovieCard = (movie: any) => (
    <View key={movie.id} className="mb-4">
      {/* Movie Card with Glassmorphism */}
      <View className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/20 mx-1">
        <View className="flex-row items-center">
          {/* Movie Poster/Icon */}
          <View className="bg-white/20 backdrop-blur-sm rounded-xl w-16 h-16 items-center justify-center mr-4 border border-white/30">
            <Text className="text-3xl">{movie.poster}</Text>
          </View>

          {/* Movie Details */}
          <View className="flex-1">
            <Text className="text-white text-lg font-bold mb-1">{movie.title}</Text>
            <Text className="text-white/70 text-sm mb-1">{movie.year} • {movie.genre}</Text>
            <View className="flex-row items-center">
              <Text className="text-yellow-400 font-semibold">⭐ {movie.rating}</Text>
              <Text className="text-white/50 text-xs ml-2">Added: {movie.dateAdded}</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="flex-row justify-end mt-4 space-x-3">
          {/* Update Button */}
          <TouchableOpacity
            onPress={() => handleUpdate(movie.id)}
            className="bg-blue-500/30 backdrop-blur-sm border border-blue-400/40 rounded-xl px-4 py-2 active:scale-95"
          >
            <Text className="text-blue-200 font-semibold text-sm">✏️ Update</Text>
          </TouchableOpacity>

          {/* Delete Button */}
          <TouchableOpacity
            onPress={() => handleDelete(movie.id)}
            className="bg-red-500/30 backdrop-blur-sm border border-red-400/40 rounded-xl px-4 py-2 active:scale-95"
          >
            <Text className="text-red-200 font-semibold text-sm">🗑️ Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="flex-1 absolute w-full z-0"
        resizeMode="cover"
      />
      {/* Background Gradient Overlay */}
      {/* <View className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-800/30" /> */}

      {/* Floating Elements for Visual Interest */}
      <View className="absolute top-20 left-8 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
      <View className="absolute top-40 right-12 w-24 h-24 bg-blue-400/20 rounded-full blur-2xl" />
      <View className="absolute bottom-32 left-10 w-40 h-40 bg-purple-500/15 rounded-full blur-3xl" />

      <ScrollView className="flex-1 px-4 pt-12" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="mb-8">
          <View className="">
            <View className="flex-row items-center justify-center mb-2">
              <View className="w-full flex-row justify-center mt-20 items-center">
                <Image source={icons.logo} className="w-12 h-10" />
              </View>
            </View>
            <Text className="text-white/70 text-center text-lg">
              Your personal movie collection
            </Text>
            <View className="bg-white/20 rounded-full px-4 py-2 self-center mt-3">
              <Text className="text-white font-semibold">{movies.length} Movies</Text>
            </View>
          </View>
        </View>

        {/* Movies List */}
        {movies.length > 0 ? (
          <View>
            {movies.map(renderMovieCard)}
          </View>
        ) : (
          /* Empty State */
          <View className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20 items-center">
            <Text className="text-6xl mb-4">🎬</Text>
            <Text className="text-white text-xl font-bold mb-2">No Saved Movies</Text>
            <Text className="text-white/70 text-center text-lg">
              Start exploring and save your favorite movies to see them here!
            </Text>
            <TouchableOpacity className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 mt-4 border border-white/30">
              <Text className="text-white font-semibold">Browse Movies</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Stats Section */}
        {movies.length > 0 && (
          <View className="mt-6 mb-8">
            <View className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/20">
              <Text className="text-white text-xl font-bold mb-4 text-center">Quick Stats</Text>
              <View className="flex-row justify-around">
                <View className="items-center">
                  <Text className="text-2xl mb-1">🎭</Text>
                  <Text className="text-white font-semibold text-lg">{movies.length}</Text>
                  <Text className="text-white/60 text-sm">Total Movies</Text>
                </View>
                <View className="items-center">
                  <Text className="text-2xl mb-1">⭐</Text>
                  <Text className="text-white font-semibold text-lg">
                    {(movies.reduce((sum, movie) => sum + parseFloat(movie.rating), 0) / movies.length).toFixed(1)}
                  </Text>
                  <Text className="text-white/60 text-sm">Avg Rating</Text>
                </View>
                <View className="items-center">
                  <Text className="text-2xl mb-1">🏆</Text>
                  <Text className="text-white font-semibold text-lg">
                    {Math.max(...movies.map(m => parseFloat(m.rating)))}
                  </Text>
                  <Text className="text-white/60 text-sm">Top Rated</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Bottom Spacing */}
        <View className="h-20" />
      </ScrollView>
    </View>
  );
}