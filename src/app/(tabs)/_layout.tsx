import { useThemeColors } from "@/hooks/useThemeColors";
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";
import { Tabs } from "expo-router";

export default function HomeTownTabs() {
  const colors = useThemeColors();
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: colors.primary }}>
      <Tabs.Screen
        name="homeTown"
        options={{
          headerShown: false,
          title: "Home Town",
          tabBarIcon: ({ size, color }) => (
            <FontAwesomeFreeSolid size={size} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="trainer"
        options={{
          headerShown: false,
          title: "Trainer",
          tabBarIcon: ({ size, color }) => (
            <FontAwesomeFreeSolid size={size} name="sitemap" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="craft"
        options={{
          headerShown: false,
          title: "Craft Room",
          tabBarIcon: ({ size, color }) => (
            <FontAwesomeFreeSolid size={size} name="hammer" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          headerShown: false,
          title: "Explore",
          tabBarIcon: ({ size, color }) => (
            <FontAwesomeFreeSolid size={size} name="map-signs" color={color} />
          ),
        }}
      />
      ;
    </Tabs>
  );
}
