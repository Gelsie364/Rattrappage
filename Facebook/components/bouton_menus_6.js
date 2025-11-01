import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import bouton_menus_6 from '../styles/bouton_menus_6';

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

const Boutons_menus_6_components = () => {
    return (
        <View style={bouton_menus_6.LeMenus}>
            <TouchableOpacity><Entypo name="home" size={26} color="#0464FC" /></TouchableOpacity>
            <TouchableOpacity><Feather name="users" size={26} color="black" /></TouchableOpacity>
            <TouchableOpacity><FontAwesome5 name="facebook-messenger" size={26} color="rgb(98, 97, 97)" /></TouchableOpacity>
            <TouchableOpacity><MaterialCommunityIcons name="television-play" size={26} color="black" /></TouchableOpacity>
            <TouchableOpacity><Ionicons name="notifications-outline" size={26} color="black" /></TouchableOpacity>
            <TouchableOpacity><Ionicons name="storefront-outline" size={26} color="black" /></TouchableOpacity>
        </View>
    );
};

export default Boutons_menus_6_components;