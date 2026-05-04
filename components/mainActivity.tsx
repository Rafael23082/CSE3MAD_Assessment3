import { ActivityContext, ActivityName } from "@/assets/context/activityContext";
import { activities } from "@/assets/data/activities";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, useColorScheme, View } from "react-native";
import Button from "./button";
import Card from "./card";

export default function MainActivity(){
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
  const activity = activities[key as ActivityName]

  return(
    <View>
        <Text style={styles.actionName}>{t(activity.actionNameKey)}</Text>
        <View style={styles.cardContainer}>
          <Card metric={t('home.metric1')} value="42" maximumWidth={true} />
        </View>
        <Button text={t('buttons.start')} action={()=>{}} marginVertical={false} />
        <Text style={[styles.actionName, {
            marginTop: 24
        }]}>{t('attempt.uploadVideo')}</Text>
        <View style={styles.box}></View>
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
      marginVertical: 16
    },
    cardContainer: {
      marginVertical: 16
    }
  });
  return styles;
}