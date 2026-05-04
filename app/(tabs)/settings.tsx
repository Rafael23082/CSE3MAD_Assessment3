import { LanguageContext } from "@/assets/context/languageContext";
import Button from "@/components/button";
import i18n from "@/i18n";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen(){
  const theme = useColorScheme();
  const isDark = theme == "dark";
  const colors = isDark ? darkTheme: lightTheme;
  const styles = createStyles(colors);
  const context = useContext(LanguageContext);
  const {t} = useTranslation();

  if (!context) {
    throw new Error("LanguageContext must be used inside LanguageProvider");
  }

  return(
    <SafeAreaView style={styles.outerContainer} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.welcomeMessage}>{t('settings.title')}</Text>
        <Text style={styles.sectionHeader}>{t('settings.selectLanguage')}</Text>
        <View style={styles.buttonsContainer}>
          <Button text={t('buttons.english')} action={()=>{
            i18n.changeLanguage("en");
          }} marginVertical={false} />
          <Button text={t('buttons.japanese')} action={()=>{
            i18n.changeLanguage("ja");
          }} marginVertical={false} />
          <Button text={t('buttons.bahasa')} action={()=>{
            i18n.changeLanguage("id");
          }} marginVertical={false} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
} 

const createStyles = (colors: ThemeColors) => {
  const styles = StyleSheet.create({
    outerContainer: {
      display: "flex",
      flexDirection: "column",
      flex: 1,
      backgroundColor: colors.backgroundColor,
    },
    container: {
      padding: 24,
      flexGrow: 1
    },
    welcomeMessage: {
      fontFamily: "PoppinsBold",
      fontSize: 22,
      color: colors.primary,
      marginBottom: 24
    },
    sectionHeader: {
      color: colors.secondary,
      fontFamily: "PoppinsRegular",
      fontSize: 20,
      marginBottom: 16
    },
    buttonsContainer: {
      display: "flex",
      rowGap: 16
    }
  });
  return styles;
}