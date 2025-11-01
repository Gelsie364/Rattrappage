import React from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import stories from '../styles/stories';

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

const Stories_components = () => {
    return (
        <View style={stories.LeStories}>
            <TouchableOpacity style={stories.LeStorieProfil}>
                <Image style={stories.LeImageStorieProfil} source={require('../assets/pdp.jpeg')}></Image>
                <Text style={stories.LeTextStorieProfil}>Créer une Storie</Text>
                <MaterialIcons style={stories.LeBtnPlus} name="add" color="white" size={18} />
            </TouchableOpacity>

            <TouchableOpacity style={stories.LeStorieProfi2}>
                <Image style={stories.LeImageStorieProfi2} source={require('../assets/futurFemme.jpg')}></Image>
                <Text style={stories.LeTextStorieProfi2}>Isabella {"\n"}Luriche</Text>
                <Text style={stories.LeStorie1Nbr}>1</Text>
            </TouchableOpacity>

            <TouchableOpacity style={stories.LeStorieProfi3}>
                <Image style={stories.LeImageStorieProfi3} source={require('../assets/nitendo.jpg')}></Image>
                <Text style={stories.LeTextStorieProfi3}>Ramily {"\n"}Francois</Text>
                <Text style={stories.LeStorie3Nbr}>5</Text>
            </TouchableOpacity>

            <TouchableOpacity style={stories.LeStorieProfi4}>
                <Image style={stories.LeImageStorieProfi4} source={require('../assets/ono.jpg')}></Image>
                <Text style={stories.LeTextStorieProfi4}>Leroy {"\n"}sHako</Text>
                <Text style={stories.LeStorie4Nbr}>2</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Stories_components;