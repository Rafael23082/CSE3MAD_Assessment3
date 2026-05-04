import Button from "@/components/button";
import InputGroup from "@/components/inputGroup";
import { ThemeColors, darkTheme, lightTheme } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignupScreen(){
    const theme = useColorScheme();
    const isDark = theme === "dark";
    const colors = isDark ? darkTheme : lightTheme;
    const styles = createStyles(colors);
    const router = useRouter();
    const {t} = useTranslation();

    const [firstName, setFirstName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return(
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView style={styles.keyboardView} behavior="height">
                <ScrollView contentContainerStyle={styles.scrollView} keyboardShouldPersistTaps="handled">
                    <View style={styles.top}>
                        <Text style={styles.welcomeText}>{t('register.greeting')}</Text>
                    </View>
                    <View style={styles.formsContainer}>
                        <View style={styles.topForms}>
                            <Text style={styles.header}>{t('register.greeting')}</Text>
                            
                            <InputGroup 
                                first={true} 
                                label={t('register.firstName')} 
                                text={firstName} 
                                setText={setFirstName} 
                                isPassword={false} 
                                placeholder={t('register.firstNamePlaceholder')}
                                isLabeled={true}
                            />
                            <InputGroup 
                                first={false} 
                                label={t('register.email')}
                                text={email} 
                                setText={setEmail} 
                                isPassword={false} 
                                placeholder={t('register.emailPlaceholder')}
                                isLabeled={true}
                            />
                            <InputGroup 
                                first={false} 
                                label={t('register.password')} 
                                text={password} 
                                setText={setPassword} 
                                isPassword={true} 
                                placeholder={t('register.passwordPlaceholder')}
                                isLabeled={true}
                            />
                        </View>
                        <Button text={t('buttons.register')} action={()=>router.push("/teamInitialization")} marginVertical={true} />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const createStyles = (colors: ThemeColors) => {
    const styles = StyleSheet.create({
        container: {
            display: "flex",
            flex: 1,
            backgroundColor: colors.backgroundColor
        },
        keyboardView: {
            flex: 1
        },
        scrollView: {
            flexGrow: 1
        },
        welcomeText: {
            fontSize: 25,
            fontFamily: "PoppinsBold",
            textAlign: "center",
            color: colors.secondary
        },
        top: {
            display: "flex",
            alignItems: "center",
            flex:0.2,
            justifyContent: "center",
            backgroundColor: colors.primary,
            paddingVertical: 40
        },
        formsContainer: {
            flex:0.8,
            paddingHorizontal: 24
        },
        header: {
            fontSize: 20,
            fontFamily: "PoppinsBold",
            textAlign: "center",
            paddingTop: 50,
            color: colors.secondary
        }, 
        fieldLabel: {
            fontFamily: "InterRegular",
            paddingTop: 30,
            color: colors.secondary
        },
        input: {
            color: "#000000",
            backgroundColor: "#FFFFFF",
            borderRadius: 5,
            borderColor: "#000000",
            marginTop: 15
        },
        topForms: {
            flex: 1
        }
    })
    return styles;
}