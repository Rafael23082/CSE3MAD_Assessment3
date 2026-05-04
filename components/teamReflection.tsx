import { ActivityContext } from "@/assets/context/activityContext";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TextInput, useColorScheme, View } from "react-native";

type teamReflectionProps = {
    reflection: string,
    setReflection: any
}

export default function TeamReflection({reflection, setReflection}: teamReflectionProps){
  const theme = useColorScheme();
  const isDark = theme == "dark";
  const colors = isDark ? darkTheme: lightTheme;
  const styles = createStyles(colors);
  const context = useContext(ActivityContext);
  const {t} = useTranslation();

  if (!context) {
  throw new Error("ActivityContext must be used inside ActivityProvider");
  }

  const { key, setActivityKey } = context;

  return(
    <View>
        <Text style={[styles.actionName, {
            marginTop: 24
        }]}>{t('attempt.teamReflection')}</Text>
        <TextInput 
            style={[styles.box, styles.body, {
                marginBottom: 32
            }]} 
            textAlignVertical="top"
            value={reflection}
            onChangeText={(text) => setReflection(text)}
            multiline
        />
    </View>
  )
} 

const createStyles = (colors: ThemeColors) => {
  const styles = StyleSheet.create({
    actionName: {
      fontFamily: "PoppinsRegular",
        fontSize: 18,
        color: colors.secondary,
        marginTop: 16
    },
    box: {
      backgroundColor: colors.card,
      width: "100%",
      height: 200,
      borderRadius: 16,
      marginVertical: 16,
      padding: 12
    },
    body: {
        color: colors.secondary,
        fontFamily: "InterRegular"
    }
  });
  return styles;
}