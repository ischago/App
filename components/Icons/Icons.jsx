import Ionicons from "@expo/vector-icons/Ionicons";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import EvilIcons from "@expo/vector-icons/EvilIcons";

export function MenuIcon({ size = 24, onPress, ...props }) {
  return (
    <Ionicons name="menu-outline" size={size} {...props} onPress={onPress} />
  );
}

export function HomeIcon({ size = 24, onPress, ...props }) {
  return <SimpleLineIcons name="home" size={size} color="black" />;
}

export function CalendarIcon({ size = 24, onPress, ...props }) {
  return <SimpleLineIcons name="calendar" size={size} color="black" />;
}

export function EbookIcon({ size = 24, onPress, ...props }) {
  return <SimpleLineIcons name="notebook" size={size} color="black" />;
}

export function ProvaiderIcon({ size = 24, onPress, ...props }) {
  return <SimpleLineIcons name="briefcase" size={size} color="black" />;
}

export function NewsIcon({ size = 24, onPress, ...props }) {
  return <SimpleLineIcons name="feed" size={size} color="black" />;
}

export function OutrosIcon({ size = 24, onPress, ...props }) {
  return <SimpleLineIcons name="grid" size={size} color="black" />;
}

export function SearchIcon({ size = 24, onPress, ...props }) {
  return (
    <EvilIcons
      name="search"
      size={24}
      color="white"
      style={{ textAlign: "center" }}
    />
  );
}

export function CloseIcon({ size = 24, onPress, ...props }) {
  return (
    <EvilIcons
      name="close"
      size={30}
      color="gray"
      style={{ textAlign: "center" }}
      onPress={onPress}
      {...props}
    />
  );
}

export function OptionsIcon({ size = 24, onPress, ...props }) {
  return (
    <SimpleLineIcons
      name="options-vertical"
      size={14}
      color="black"
      onPress={onPress}
      {...props}
    />
  );
}
