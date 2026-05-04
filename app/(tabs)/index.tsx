import Card from "@/components/card";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen(){
    const theme = useColorScheme();
    const isDark = theme == "dark";
    const colors = isDark ? darkTheme: lightTheme;
    const styles = createStyles(colors);
    const {t} = useTranslation();

    return(
        <SafeAreaView style={styles.container}>
            <Text style={styles.welcomeMessage}>{t('home.title')}</Text>
            <Text style={styles.subHeader}>{t('home.subtitle')}</Text>
            <View style={styles.cardContainer}>
                <Card metric={t('home.metric1')} value="10" maximumWidth={false} />
                <Card metric={t('home.metric2')} value="42" maximumWidth={false} />
            </View>
            <Text style={styles.sectionHeader}>{t('home.sectionTitle')}</Text>
            {(t('home.bulletpoints', { returnObjects: true }) as string[]).map((item, index) => (
                <Text key={index} style={styles.body}>• {item}</Text>
            ))}
        </SafeAreaView>
    )
}

const createStyles = (colors: ThemeColors) => {
    const styles = StyleSheet.create({
        container: {
            display: "flex",
            flexDirection: "column",
            flex: 1,
            backgroundColor: colors.backgroundColor,
            padding: 24,
        },
        welcomeMessage: {
            fontFamily: "PoppinsBold",
            fontSize: 22,
            color: colors.primary
        },
        subHeader: {
            fontFamily: "InterRegular",
            color: colors.secondary,
            marginTop: 5
        },
        cardContainer: {
            display: "flex",
            marginTop: 24,
            flexDirection: "row",
            justifyContent: "space-between"
        }, 
        sectionHeader: {
            color: colors.secondary,
            fontFamily: "PoppinsRegular",
            fontSize: 20,
            paddingTop: 40
        },
        body: {
            color: colors.secondary,
            fontFamily: "InterRegular",
            paddingTop: 15
        }
    });
    return styles;
}