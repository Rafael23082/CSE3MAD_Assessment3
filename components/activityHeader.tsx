import { ActivityContext, ActivityName } from "@/assets/context/activityContext";
import { activities } from "@/assets/data/activities";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, useColorScheme, View } from "react-native";

export default function ActivityHeader(){
  const theme = useColorScheme();
  const isDark = theme == "dark";
  const colors = isDark ? darkTheme: lightTheme;
  const styles = createStyles(colors);
  const context = useContext(ActivityContext);
  const [time, setTime] = useState(300)
  const {t} = useTranslation();

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (isNaN(time) || prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000)
    return () => clearInterval(interval);
  }, [])

  const formatNumber = (s: number) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  }  

  if (!context) {
  throw new Error("ActivityContext must be used inside ActivityProvider");
  }

  const { key, setActivityKey } = context;
  const activity = activities[key as ActivityName]

  return(
    <View>
        <Text style={styles.head}>{t(activity.titleKey)}</Text>
        <View style={styles.subContainer}>
        <Text style={styles.sectionHeader}>{t('attempt.activity')}</Text>
        <View style={styles.timerContainer}>
            <Text style={[styles.sectionHeader, {
            lineHeight: 20
            }]}>{formatNumber(time)}</Text>
        </View>
        </View>
    </View>
  )
} 

const createStyles = (colors: ThemeColors) => {
  const styles = StyleSheet.create({
    subContainer: {
      display: "flex",
      justifyContent: "space-between",
      flexDirection: "row",
      alignItems: "center"
    },
    timerContainer: {
      padding: 8,
      borderWidth: 1,
      borderColor: colors.secondary,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    head: {
      fontFamily: "PoppinsBold",
      fontSize: 22,
      color: colors.primary,
      marginBottom: 24
    },
    sectionHeader: {
        fontFamily: "PoppinsRegular",
        fontSize: 20,
        color: colors.secondary,
    },
  });
  return styles;
}