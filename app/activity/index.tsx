import { ActivityContext, ActivityName } from "@/assets/context/activityContext";
import { activities } from "@/assets/data/activities";
import ActivityHeader from "@/components/activityHeader";
import Button from "@/components/button";
import MainActivity from "@/components/mainActivity";
import TeamReflection from "@/components/teamReflection";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { KeyboardAvoidingView, ScrollView, StyleSheet, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ActivityStartAttemptScreen(){
  const theme = useColorScheme();
  const isDark = theme == "dark";
  const colors = isDark ? darkTheme: lightTheme;
  const styles = createStyles(colors);
  const context = useContext(ActivityContext);
  const [reflection, setReflection] = useState("");
  const router = useRouter();
  const {t} = useTranslation();

  if (!context) {
  throw new Error("ActivityContext must be used inside ActivityProvider");
  }

  const { key, setActivityKey } = context;
  const activity = activities[key as ActivityName]

  return(
    <SafeAreaView style={styles.outerContainer} edges={["top"]}>
      <KeyboardAvoidingView style={{flex: 1}} behavior="height">
        <ScrollView contentContainerStyle={styles.container}>
            <ActivityHeader />
            <MainActivity /> 
            <TeamReflection
              reflection={reflection}
              setReflection={setReflection
              }
            />
            <Button text={t('buttons.submit')} action={()=>{router.push("/activityResults")}} marginVertical={false} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  });
  return styles;
}