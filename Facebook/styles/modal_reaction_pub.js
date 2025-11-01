import { StyleSheet } from "react-native";

const modal_reaction_pub = StyleSheet.create({
    modalContainer: {
        marginRight: 10,
        padding: 2,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: 'rgb(195, 193, 193)',
        borderWidth: 1,
        flexDirection: 'column',
    },

    modalWrapper: {
        flex: 1,
        position: 'relative',
    },

    LeJadoreReact: {
        color: 'white',
        backgroundColor: '#D62F3D',
        borderRadius: 100,
        padding: 4,
        fontSize: 30,
        paddingLeft: 8,
        paddingRight: 8,
        marginRight: 30,
    },

    LeJaimeReact: {
        color: 'white',
        backgroundColor: '#hsl(212, 78.60%, 59.60%)',
        borderRadius: 100,
        padding: 4,
        fontSize: 30,
        paddingLeft: 10,
        paddingRight: 8,
        marginRight: 25,
    },
});

export default modal_reaction_pub;