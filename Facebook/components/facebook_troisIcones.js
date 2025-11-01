import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import facebook_troisIcones from '../styles/facebook_troisIcones';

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

const Facebook_troisIcones_components = () => {
    return (
        <View style={facebook_troisIcones.LeEntete}>
            <TouchableOpacity style={facebook_troisIcones.LeBtnIconeFacebook}><Image style={facebook_troisIcones.LeIconeFacebook} source={require('../assets/facebook.png')}></Image></TouchableOpacity>
            <View style={facebook_troisIcones.LeTroisIconesHaut}>
                <TouchableOpacity><Entypo name="plus" style={facebook_troisIcones.LeStyleIcons} size={26} color="black" /></TouchableOpacity>
                <TouchableOpacity><Icon name="search" style={facebook_troisIcones.LeStyleIcons} size={24} color="black" /></TouchableOpacity>
                <TouchableOpacity><Ionicons name="menu" style={facebook_troisIcones.LeStyleIcons} size={24} color="black" /></TouchableOpacity>
            </View>
        </View>
    );
};

export default Facebook_troisIcones_components;