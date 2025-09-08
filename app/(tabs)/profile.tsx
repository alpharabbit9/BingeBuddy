import { useAuth } from "@/Context/AuthContext";
import {
  Bell,
  ChevronRight,
  Edit3,
  Heart,
  HelpCircle,
  LogOut,
  Play,
  Settings,
  Shield,
  Star,
  User,
} from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("favorites");
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const { signOut, user } = useAuth()

  const handleTabChange = (tab) => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => setActiveTab(tab));
  };

  const menuItems = [
    { icon: Bell, label: "Notifications", color: "#60A5FA" },
    { icon: Shield, label: "Privacy & Security", color: "#34D399" },
    { icon: Settings, label: "App Settings", color: "#A78BFA" },
    { icon: HelpCircle, label: "Help & Support", color: "#FB923C" },

  ];

  const favoriteMovies = [
    { id: 1, title: "Inception", rating: 9.2, year: 2010 },
    { id: 2, title: "Interstellar", rating: 8.9, year: 2014 },
    { id: 3, title: "The Dark Knight", rating: 9.5, year: 2008 },
    { id: 4, title: "Pulp Fiction", rating: 8.8, year: 1994 },
  ];

  return (
    <View className="flex-1 bg-[#030014] px-5 pt-10">
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-white text-2xl font-bold">Profile</Text>
          <TouchableOpacity className="p-3 rounded-full bg-white/10">
            <Edit3 size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View className="bg-white/5 rounded-3xl p-6 mb-6 border border-white/10">
          <View className="flex-row items-center mb-5">
            <View className="w-20 h-20 rounded-full bg-purple-400 justify-center items-center relative mr-4">
              <Text className="text-white text-2xl font-bold"><User color={"#ffffff"} /></Text>
              <View className="absolute w-5 h-5 bg-green-400 border-2 border-white rounded-full bottom-1 right-1" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-lg font-bold">{user?.name}</Text>
              <Text className="text-white/60 text-sm mb-1">Movie Enthusiast</Text>
              <View className="flex-row items-center">
                <Text className="text-white/50 text-xs">Member since 2023</Text>
                <Text className="text-white/50 mx-2">•</Text>
                <Text className="text-purple-400 text-xs">Premium</Text>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View className="flex-row justify-between">
            {[
              { value: "247", label: "Movies\nWatched", color: "#FFFFFF" },
              { value: "89", label: "Favorites", color: "#A78BFA" },
              { value: "4.8", label: "Avg Rating", color: "#EC4899" },
            ].map((stat, i) => (
              <View
                key={i}
                className="bg-white/5 rounded-xl p-3 w-[30%] items-center border border-white/10"
              >
                <Text className="text-2xl font-bold" style={{ color: stat.color }}>
                  {stat.value}
                </Text>
                <Text className="text-white/60 text-xs text-center whitespace-pre-line">
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Tabs */}
        <View className="flex-row bg-white/5 rounded-2xl p-1 mb-5 border border-white/10">
          {["favorites", "watchlist", "reviews"].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => handleTabChange(tab)}
              className={`flex-1 py-3 rounded-xl ${activeTab === tab ? "bg-purple-400" : ""}`}
            >
              <Text
                className={`text-center font-medium text-sm ${activeTab === tab ? "text-white" : "text-white/60"
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        <Animated.View style={{ opacity: fadeAnim }}>
          {activeTab === "favorites" && (
            <View>
              <View className="flex-row items-center mb-3">
                <Heart size={20} color="#F87171" />
                <Text className="text-white text-lg font-semibold ml-2">Favorite Movies</Text>
              </View>
              {favoriteMovies.map((movie) => (
                <TouchableOpacity
                  key={movie.id}
                  className="bg-white/5 rounded-2xl border border-white/10 p-4 flex-row justify-between items-center mb-3"
                >
                  <View className="flex-row flex-1 items-center">
                    <View className="w-12 h-16 bg-gray-600/60 rounded-lg justify-center items-center mr-4">
                      <Play size={16} color="white" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-white font-semibold">{movie.title}</Text>
                      <Text className="text-white/60 text-sm">{movie.year}</Text>
                    </View>
                  </View>
                  <View className="flex-row items-center">
                    <Star size={16} color="#FBBF24" />
                    <Text className="text-yellow-400 font-semibold ml-1">{movie.rating}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {activeTab === "watchlist" && (
            <View className="items-center py-12">
              <Play size={24} color="gray" />
              <Text className="text-white/60 mt-2">Your watchlist is empty</Text>
            </View>
          )}

          {activeTab === "reviews" && (
            <View className="items-center py-12">
              <Star size={24} color="gray" />
              <Text className="text-white/60 mt-2">No reviews yet</Text>
            </View>
          )}
        </Animated.View>

        {/* Settings */}
        <Text className="text-white text-lg font-semibold my-4">Settings</Text>
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <TouchableOpacity
              key={i}
              className="bg-white/5 rounded-2xl border border-white/10 p-4 flex-row justify-between items-center mb-2"
            >
              <View className="flex-row items-center">
                <Icon size={20} color={item.color} />
                <Text className="text-white ml-3">{item.label}</Text>
              </View>
              <ChevronRight size={18} color="#888" />
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity

          onPress={signOut}
          className="bg-white/5 rounded-2xl border border-white/10 p-4 flex-row justify-between items-center mb-2"
        >

          <View className="flex-row items-center">
            <LogOut size={20} color="#F87171" />
            <Text className="text-white ml-3">Sign Out</Text>
          </View>
          <ChevronRight size={18} color="#888" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Profile;
