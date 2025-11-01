import React from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import publications from '../styles/publications';
import profil_et_aQuoiPensezVous from '../styles/profil_et_aQuoiPensezVous';

import Icon from '../icones/icones';
import Ionicons from '@expo/vector-icons/Ionicons'; //Pour l'icone "menu" car il ne trouve pas
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import Fontisto from 'react-native-vector-icons/Fontisto';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import EvilIcons from 'react-native-vector-icons/EvilIcons';

const Profil_pub_1_components = () => {
    return (
        <View style={publications.LePub1}>
            <TouchableOpacity><Image style={profil_et_aQuoiPensezVous.LeImageProfil} source={require('../assets/profilPub1.jpg')}></Image></TouchableOpacity>
            <TouchableOpacity><Text style={publications.LePub1Text}>Jhanna Raz
                <Text style={publications.LePub1Text2}>{"\n"}18 h . <FontAwesome name="globe" color="rgb(151, 147, 147)" size={14} /></Text>
            </Text>
            </TouchableOpacity>
            <TouchableOpacity><Ionicons style={publications.LeBtnTroisPoints} name="ellipsis-horizontal" color="rgb(166, 165, 165)" size={24} /></TouchableOpacity>
            <TouchableOpacity><AntDesign style={publications.LeBtnCroix} name="close" color="rgb(150, 148, 148)" size={24} /></TouchableOpacity>
        </View>
    );
};

export default Profil_pub_1_components;