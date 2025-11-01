import { StyleSheet } from "react-native";

const facebook_troisIcones = StyleSheet.create({
    LeEntete: {
        width: '100%',
        height: '10%',
        position: 'absolute',
        top: 15,
        left: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
    },

    LeIconeFacebook: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },

    LeBtnIconeFacebook: {
        width: '40%',
        height: '100%',
        resizeMode: 'contain',
    },

    LeTroisIconesHaut: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '40%',
        height: '100%',
        alignItems: 'center',
    },

    LeStyleIcons: {
        backgroundColor: '#E5E5E5',
        borderRadius: 40,
        paddingHorizontal: 7,
        paddingVertical: 6,
    },

});

export default facebook_troisIcones;