import React from 'react';
import { View, TouchableOpacity, Image, Text, Modal } from 'react-native';
import modal_reaction_pub from '../styles/modal_reaction_pub';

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



const Modal_reaction_pub_components = ({ visible }) => {
    return (
        <Modal visible={afficheModal} transparent={true} animationType="fade" onRequestClose={() => setAfficheModal(false)}>
            <TouchableWithoutFeedback onPress={() => setAfficheModal(false)}>
                <View style={modal_reaction_pub.modalWrapper}>
                    <TouchableWithoutFeedback>
                        <View style={[modal_reaction_pub.modalContainer, { top: positionBouton.y - 235, left: positionBouton.x }]}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15, marginBottom: 25 }}>
                                <TouchableOpacity>
                                    <AntDesign style={modal_reaction_pub.LeJaimeReact} name="like1" size={24} />
                                    <Text>J'aime</Text>
                                </TouchableOpacity>
                                <TouchableOpacity>
                                    <AntDesign style={modal_reaction_pub.LeJadoreReact} name="heart" size={24} />
                                    <Text>J'adore</Text>
                                </TouchableOpacity>
                                <TouchableOpacity>
                                    <Text style={{ fontSize: 30, marginTop: -13 }}>🤗</Text>
                                    <Text>Solidaire</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                                <TouchableOpacity style={{ marginRight: 10 }}>
                                    <Text style={{ fontSize: 30 }}>😆</Text>
                                    <Text>Haha</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={{ marginRight: 10 }}>
                                    <Text style={{ fontSize: 30 }}>😮</Text>
                                    <Text>Wouah</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={{ marginRight: 15 }}>
                                    <Text style={{ fontSize: 30 }}>😢</Text>
                                    <Text>Triste</Text>
                                </TouchableOpacity>
                                <TouchableOpacity>
                                    <Text style={{ fontSize: 30 }}>😡</Text>
                                    <Text>En colère</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>

        </Modal>
    );
};

export default Modal_reaction_pub_components;