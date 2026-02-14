import ListCityChoice from "@/components/input/ListCityChoice";
import { CityListValid } from "@/database/cityValid";
import useThemeColor from "@/hook/useThemeColor";
import { useEffect, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

export default function InputSignIn3({ setCity }: { setCity: any }) {
  const palete = useThemeColor();
  const [selflist, setSelfList] = useState(CityListValid);
  const [search, setSearch] = useState("");
  const [indexCity, setIndexCity] = useState(0);

  useEffect(() => {
    const tmp = CityListValid.filter((a) =>
      a.toLowerCase().includes(search.toLowerCase())
    );
    setSelfList(tmp);
  }, [search]);

  return (
    <View style={{ gap: 12, flex: 1 }}>
      <TextInput
        style={[styles.searchBar, { borderBottomColor: palete.grayHidden }]}
        placeholder="Nom de votre ville"
        onChangeText={setSearch}
        value={search}
      />
      <ListCityChoice
        city={indexCity}
        setCity={setIndexCity}
        setNameCity={setCity}
        list={selflist}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    paddingHorizontal: 12,
    borderBottomWidth: 1,
  },
});
