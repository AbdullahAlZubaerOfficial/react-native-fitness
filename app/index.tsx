import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit and main screen index.tsx</Text>
   <Link href="/auth/signup">Sign Up</Link> 
   {/* <Link href="/auth/verify-email">Verify Email</Link> 
    

      <Link href="/login" >Login</Link> */}
    </View>
  );
}
