import Button from "@/components/button";
import InputGroup from "@/components/inputGroup";
import { darkTheme, lightTheme, ThemeColors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function teamInitializationPage(){
    const theme = useColorScheme();
    const isDark = theme == "dark";
    const colors = isDark ? darkTheme: lightTheme;
    const styles = createStyles(colors);
    const router = useRouter();
    const [teamName, setTeamName] = useState("");
    const [gradeLevel, setGradeLevel] = useState("");
    const [members, setMembers] = useState<string[]>([""]);
    const {t} = useTranslation();

    return(
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView style={styles.keyboardView} behavior="height">
                <ScrollView contentContainerStyle={{ paddingHorizontal: 24, flexGrow: 1 }} keyboardShouldPersistTaps="handled">
                    <View style={{flexGrow: 1}}>
                        <Text style={styles.title}>{t('teamInitialization.title')}</Text>

                        <InputGroup 
                            first={true} 
                            label={t('teamInitialization.teamName')} 
                            text={teamName} 
                            setText={setTeamName} 
                            isPassword={false} 
                            placeholder={t('teamInitialization.teamNamePlaceholder')}
                            isLabeled={true}
                        />
                        <InputGroup 
                            first={false} 
                            label={t('teamInitialization.gradeLevel')}
                            text={gradeLevel} 
                            setText={setGradeLevel} 
                            isPassword={false} 
                            placeholder={t('teamInitialization.gradeLevelPlaceholder')}
                            isLabeled={true}
                        />
                        {members.map((member, index) => (
                            <InputGroup
                                first={index == 0}
                                label={t('teamInitialization.memberName')}
                                key={index}
                                text={member}
                                setText={(text) => {
                                    setMembers(prev => {
                                        const updated = [...prev];
                                        updated[index] = text;
                                        return updated;
                                    });
                                }}
                                placeholder={t('teamInitialization.memberNamePlaceholder')}
                                isPassword={false}
                                isLabeled={index == 0}
                            />
                        ))}             
                        <Text 
                            style={styles.addMemberText}
                            onPress={() => {    
                                setMembers(prev => [...prev, ""]);
                            }}
                        >{t('teamInitialization.addMember')}</Text>
                    </View>
                    <Button text={t('buttons.createTeam')} action={()=>router.push("/(tabs)")} marginVertical={true} />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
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
        title: {
            fontSize: 25,
            fontFamily: "PoppinsBold",
            textAlign: "center",
            marginTop: 120,
            color: colors.secondary
        },
        addMemberText: {
            color: colors.primary,
            marginTop: 15
        }
    })
    return styles;
}