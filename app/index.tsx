import Button from "@/components/button";
import { ThemeColors, darkTheme, lightTheme } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen(){
    const scheme = useColorScheme();
    const router = useRouter();
    const isDark = scheme === "dark";
    const colors = isDark ? darkTheme: lightTheme;
    const styles = createStyles(colors);
    const {t} = useTranslation();
    
    return(
        <SafeAreaView style={styles.container}>
            <View style={styles.top}>
                <Text 
                    style={styles.title}>STEMMLAB</Text>
                <Text 
                    style={styles.secondary}>{t('landing.tagline')}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <Button text={t('buttons.register')} action={()=>router.push("/signup")} marginVertical={false} />
                <Button text={t('buttons.login')} action={()=>router.push("/login")} marginVertical={false} />
            </View>
        </SafeAreaView >
    );
}

const createStyles = (colors: ThemeColors) => {
    const styles = StyleSheet.create({
        container:{
            display: "flex",
            flex: 1,
            backgroundColor: colors.backgroundColor,
            paddingHorizontal: 24
        },  
        top: {
            flex: 1,
            display: "flex",
            justifyContent: "center",
        },
        title: {
            fontFamily: "PoppinsExtraBold",
            fontSize: 45,
            textAlign: "center",
            color: colors.primary
        },
        secondary: {
            fontFamily: "InterRegular",
            fontSize: 17,
            textAlign: "center",
            color: colors.secondary,
            marginTop: 10
        },
        buttonContainer: {
            display: "flex",
            flexDirection: "column",
            rowGap: 20,
            width: "100%",
            alignItems: "center",
            marginBottom: 40
        }
    })
    return styles;
}