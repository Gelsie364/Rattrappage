import React from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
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

const Profil_et_aQuoiPensezVous_components = () => {
    return (
        <View style={profil_et_aQuoiPensezVous.LeConteneurProfil}>
            <TouchableOpacity><Image style={profil_et_aQuoiPensezVous.LeImageProfil} source={require('../assets/pdp.jpeg')}></Image></TouchableOpacity>
            <TouchableOpacity><Text style={profil_et_aQuoiPensezVous.LePensezVous}>A quoi pensez-vous?</Text></TouchableOpacity>
            <TouchableOpacity><MaterialIcons style={profil_et_aQuoiPensezVous.LeGalerie} name="photo-library" color="#3FB45C" size={34} />
                <Text style={profil_et_aQuoiPensezVous.LeTextePhoto}>Photo</Text></TouchableOpacity>
        </View>
    );
};

export default Profil_et_aQuoiPensezVous_components;