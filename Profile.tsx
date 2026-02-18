import React from "react";
import { View, Text } from "react-native";

type ProfileProps = {
  name: string;
  age: number;
};

export default function Profile({ name, age }: ProfileProps) {
  return (
    <View>
      <Text>Halo nama ku, {name}!</Text>
      <Text>Umur ku, {age} tahun</Text>
    </View>
  );
}
