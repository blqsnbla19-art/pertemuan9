// App.js — Entry point aplikasi Travel Buddy (Pertemuan 9)
import React from 'react';
import { View, Text, Button, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; 

// ======= 1. DATA DESTINASI (KUSTOM) =======
const destinations = [
  { id: 1, name: 'bagoest', description: 'Destinasi seru dengan pemandangan indah', rating: 4.9 },
  { id: 2, name: 'dila', description: 'Tempat santai yang sejuk dan asri', rating: 4.8 },
  { id: 3, name: 'cabil', description: 'Kota penuh sejarah dan kuliner lezat', rating: 4.7 },
  { id: 4, name: 'nayay', description: 'Pantai eksotis dengan sunset terbaik', rating: 4.6 },
];

// ======= 2. SCREEN COMPONENTS =======

// --- HOME SCREEN ---
function HomeScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' }}>
          Popular Destinations
        </Text>
        
        {destinations.map((dest) => (
          <TouchableOpacity
            key={dest.id}
            onPress={() => navigation.navigate('Detail', { destination: dest })}  
            style={{
              backgroundColor: '#f5f5f5',
              padding: 12,
              marginBottom: 10,
              borderRadius: 8,
              borderLeftWidth: 4,
              borderLeftColor: '#00b894',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#333' }}>
              {dest.name}
            </Text>
            <Text style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
              {dest.description}
            </Text>
            <Text style={{ fontSize: 12, color: '#00b894', marginTop: 4, fontWeight: '600' }}>
              ⭐ {dest.rating}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

// --- DETAIL SCREEN ---
function DetailScreen({ route }) {
  const { destination } = route.params;  

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#00b894', marginBottom: 16 }}>
        📍 {destination.name}
      </Text>
      
      <View style={{ backgroundColor: '#f5f5f5', padding: 16, borderRadius: 8, marginBottom: 16 }}>
        <Text style={{ fontSize: 14, color: '#333', lineHeight: 20 }}>
          {destination.description}
        </Text>
      </View>
      
      <View style={{ backgroundColor: '#fff9e6', padding: 12, borderRadius: 8 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#f39c12' }}>
          Rating: {destination.rating} ⭐
        </Text>
      </View>
    </View>
  );
}

// --- SEARCH SCREEN ---
function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigation.navigate('SearchTab', {
        screen: 'SearchResults',
        params: { query: searchQuery }
      });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>🔍 Search</Text>
      <TextInput
        placeholder="Search destination..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={{
          borderWidth: 1,
          borderColor: '#dddddd',
          padding: 10,
          borderRadius: 8,
          marginBottom: 12,
          fontSize: 14,
        }}
      />
      <TouchableOpacity
        onPress={handleSearch}
        style={{
          backgroundColor: '#00b894',
          padding: 12,
          borderRadius: 8,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Search</Text>
      </TouchableOpacity>
    </View>
  );
}

// --- SEARCH RESULT SCREEN ---
function SearchResultScreen({ route }) {
  const { query } = route.params || { query: '' };
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>🔍 Hasil Pencarian: "{query}"</Text>
    </View>
  );
}

// --- FAVORITES SCREEN ---
function FavoritesScreen() {
  const favorites = [
    { id: 1, name: 'bagoest' },
    { id: 3, name: 'cabil' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>❤️ My Favorites</Text>
      {favorites.length === 0 ? (
        <Text style={{ color: '#999' }}>No favorites yet</Text>
      ) : (
        <View>
          {favorites.map((fav) => (
            <View
              key={fav.id}
              style={{
                backgroundColor: '#ffe8e8',
                padding: 12,
                marginBottom: 10,
                borderRadius: 8,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#d32f2f' }}>
                ❤️ {fav.name}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

// ======= 3. NAVIGATORS SETUP =======
const Stack = createNativeStackNavigator();  
const Tab = createBottomTabNavigator();       

// --- HOME STACK ---
function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#00b894' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: '🏠 Home' }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: '📍 Destination Detail' }}
      />
    </Stack.Navigator>
  );
}

// --- SEARCH STACK ---
function SearchStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#00b894' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="SearchMain" component={SearchScreen} options={{ title: '🔍 Search' }} />
      <Stack.Screen name="SearchResults" component={SearchResultScreen} options={{ title: 'Search Results' }} />
    </Stack.Navigator>
  );
}

// --- MAIN TAB NAVIGATOR (BOTTOM TABS) ---
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,  
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') iconName = 'home';
          if (route.name === 'SearchTab') iconName = 'search';
          if (route.name === 'FavoritesTab') iconName = 'heart';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#00b894',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { backgroundColor: '#f5f5f5', paddingBottom: 5 },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchStackNavigator}
        options={{ title: 'Search' }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{ title: 'Favorites' }}
      />
    </Tab.Navigator>
  );
}

// ======= 4. MAIN APP COMPONENT =======
export default function App() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}