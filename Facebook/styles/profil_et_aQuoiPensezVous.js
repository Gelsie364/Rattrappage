import { StyleSheet } from "react-native";

const profil_et_aQuoiPensezVous = StyleSheet.create({
    LeConteneurProfil: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1,
    },

    LeImageProfil: {
        width: 45,
        height: 45,
        marginLeft: 10,
        borderRadius: 100,
        marginTop: 16,
    },
    LePensezVous: {
        marginTop: 18,
        fontSize: 16,
        backgroundColor: '#rgb(240, 240, 240)',
        padding: 7,
        paddingLeft: 20,
        paddingRight: 20,
        borderRadius: 20,
        color: 'black',
    },

    LeGalerie: {
        marginTop: 16,
        marginRight: 10,
        borderRadius: 20,
    },

    LeTextePhoto: {
        color: 'black',
        fontSize: 13,
        paddingTop: 0,
        marginRight: 10,
    },

    LeTextPointVert: {
        color: '#3FB45C',
        fontSize: 90,
        position: 'absolute',
        top: -67,
        left: 35,
    },
});

export default profil_et_aQuoiPensezVous;