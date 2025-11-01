import { StyleSheet } from "react-native";

const publications = StyleSheet.create({
    LePub1: {
        width: '100%',
        flexDirection: 'row',
        padding: 10,
    },

    LePub1Text: {
        color: 'black',
        fontSize: 15,
        fontWeight: 'bold',
        marginTop: 17,
        marginLeft: 10,
    },

    LePub1TextIntermediaire: {
        fontWeight: 'normal',
    },

    LePub1Text2: {
        color: 'rgb(151, 147, 147)',
        fontSize: 12,
        fontWeight: 'normal',
    },

    LeBtnTroisPoints: {
        marginTop: 20,
        marginLeft: 110,
        marginRight: 7,
    },

    LeBtnCroix: {
        marginTop: 20,
        marginRight: 10,
    },

    LeTextIndication1: {
        color: 'black',
        fontSize: 15,
        marginLeft: 10,
    },

    LeImagePub1: {
        width: '100%',
        height: 400,
        resizeMode: 'cover',
        marginTop: 10,
        pointerEvents: 'none', // Pour que l'image ne soit pas cliquable
    },

    LeContenuPub1: {
        width: '100%',
        height: 400,
        marginTop: 2,
    },

    LeReactionPub1: {
        width: '100%',
        height: 50,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 10,
    },

    LeJadore: {
        color: 'white',
        backgroundColor: '#D62F3D',
        borderRadius: 100,
        padding: 4,
    },

    LeJaime: {
        color: 'white',
        backgroundColor: '#hsl(212, 78.60%, 59.60%)',
        borderRadius: 100,
        padding: 4,
    },

    LeTextCommentaire: {
        color: 'rgb(98, 96, 96)',
        fontSize: 14,
        marginLeft: 10,
        marginTop: 5,
        position: 'absolute',
        top: 790, left: 195,
    },

    LeAjoutReactionPub1: {
        width: '100%',
        height: 50,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: -14,
    },

    LeReact: {
        width: '22%',
        color: 'rgb(98, 96, 96)',
        marginLeft: 5,
        backgroundColor: '#ebe6e2',
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 50,
        padding: 8,
    },

    LeReact2: {
        width: '22%',
        color: 'rgb(98, 96, 96)',
        marginLeft: 10,
        backgroundColor: '#ebe6e2',
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 50,
        padding: 8,
    },

    LeReact3: {
        width: '22%',
        color: 'rgb(98, 96, 96)',
        marginLeft: 10,
        backgroundColor: '#ebe6e2',
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 50,
        padding: 8,
    },

    LeReact4: {
        width: '22%',
        color: 'rgb(98, 96, 96)',
        marginLeft: 10,
        marginRight: 10,
        backgroundColor: '#ebe6e2',
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 50,
        padding: 8,
    },

    //--------------------------------------------------------------------
    LePub2: {
        width: '100%',
        flexDirection: 'row',
        padding: 10,
        paddingTop: 0,
    },

    LeBtnTroisPoints2: {
        marginTop: 20,
        marginLeft: 35,
        marginRight: 7,
    },

    LeBtnCroix2: {
        marginTop: 20,
        marginRight: 10,
    },

    LeTextCommentaire2: {
        color: 'rgb(98, 96, 96)',
        fontSize: 14,
        marginLeft: 10,
        marginTop: 5,
        position: 'absolute',
        top: 1570, left: 180,
    },
});

export default publications;