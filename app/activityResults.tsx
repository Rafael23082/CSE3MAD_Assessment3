import { ActivityContext } from "@/assets/context/activityContext";
import { activities } from "@/assets/data/activities";
import Button from "@/components/button";
import Card from "@/components/card";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ActivityResultsScreen(){
    const theme = useColorScheme();
    const isDark = theme == "dark";
    const colors = isDark ? darkTheme: lightTheme;
    const styles = createStyles(colors);
    const context = useContext(ActivityContext);
    const router = useRouter();
    const {t} = useTranslation();

    if (!context) {
    throw new Error("ActivityContext must be used inside ActivityProvider");
    }

    const { key, setActivityKey } = context;
    if (!key) return null;

    const activity = activities[key];

    return(
        <SafeAreaView style={styles.outerContainer} edges={["top"]}>
            <KeyboardAvoidingView behavior="height">
                <ScrollView contentContainerStyle={styles.container}>
                    <Text style={styles.head}>{t(activity.titleKey)}</Text>
                    <Text style={styles.sectionHeader}>{t('results.attempt')}</Text>
                    <Text style={styles.body}>{t('results.completed')}</Text>
                    <Text style={styles.body}>{t('results.highestScore')}</Text>
                    <Text style={styles.body}>{t('results.achievedScore')}</Text>

                    <View style={[styles.cardContainer, {
                        marginBottom: 24
                    }]}>
                        <Card metric={t('home.metric1')} value="10" maximumWidth={false} />
                        <Card metric={t('home.metric2')} value="42" maximumWidth={false} />
                    </View>

                    <TextInput 
                        style={[styles.box, {
                            marginBottom: 32,
                            padding: 12,
                        }]} 
                        textAlignVertical="top"
                        multiline
                        placeholder={t('results.commentPlaceholder')}
                        placeholderTextColor={colors.secondary}
                    />
                    <Button text={t('buttons.done')} action={()=>{router.push("/(tabs)/activities")}} marginVertical={false} />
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
        body: {
            color: colors.secondary,
            fontFamily: "interRegular",
            fontSize: 16,
            marginTop: 4
        },
        cardContainer: {
            display: "flex",
            marginTop: 24,
            flexDirection: "row",
            justifyContent: "space-between"
        },
        box: {
            backgroundColor: colors.card,
            width: "100%",
            height: 200,
            borderRadius: 16,
            color: colors.secondary,
            fontSize: 16,
        }
    });
    return styles;
}