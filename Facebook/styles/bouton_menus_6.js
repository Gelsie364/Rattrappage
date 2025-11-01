import { StyleSheet } from "react-native";

const bouton_menus_6 = StyleSheet.create({
    LeMenus: {
        width: '100%',
        height: '10%',
        position: 'absolute',
        top: '11%',
        left: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 85,
    },

    LeTexteRouge: {
        color: 'white',
        fontSize: 11,
        fontWeight: 'bold',
        backgroundColor: '#D62F3D',
        borderRadius: 40,
        position: 'absolute',
        top: 84,
        left: 30,
        padding: 1,
    },

    LeTexteRouge2: {
        color: 'white',
        fontSize: 11,
        fontWeight: 'bold',
        backgroundColor: '#D62F3D',
        borderRadius: 30,
        position: 'absolute',
        top: 84,
        right: 122,
        padding: 1,
    },
});

export default bouton_menus_6;