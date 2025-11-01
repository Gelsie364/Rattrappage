import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import { TouchableOpacity, StyleSheet, Text, View, Image, ScrollView, Modal, TouchableWithoutFeedback } from 'react-native';
import Icon from './icones/icones.js'; // Importation de fichier contenant les icones

//------------------------------------------------------------------------------------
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

//----Importation des styles-----------------------------------------------------------------------------------
import container from './styles/container';
import bouton_menus_6 from './styles/bouton_menus_6';
import les_tiret_separations from './styles/les_tiret_separations';
import scroll from './styles/scroll';
import profil_et_aQuoiPensezVous from './styles/profil_et_aQuoiPensezVous';
import stories from './styles/stories';
import publications from './styles/publications';
import modal_reaction_pub from './styles/modal_reaction_pub';

//----Importation des composants----------------------------------------------------------------------------------
import Facebook_troisIcones_components from './components/facebook_troisIcones';
import Boutons_menus_6_components from './components/bouton_menus_6';
import Profil_et_aQuoiPensezVous_components from './components/profil_et_aQuoiPensezVous';
import Stories_components from './components/stories.js';
import Profil_pub_1_components from './components/profil_pub_1.js';

export default function App() {
  const [nomIconeLike, setNomIconeLike] = useState('like2');
  const [couleurIconeApresClique, setCouleurIconeApresClique] = useState('rgb(98, 96, 96)');

  const [afficheModal, setAfficheModal] = useState(false);
  const [positionBouton, setPositionBouton] = useState({ x: 0, y: 0 });
  const boutonRef = useRef(null);

  const [afficheText, setAfficheText] = useState(false);
  const [afficheVoirPlus, setAfficheVoirPlus] = useState(true);

  const toucheRapide = () => {
    setNomIconeLike(nomIconeLike === 'like2' ? 'like1' : 'like2'); //change l'état
    setCouleurIconeApresClique(nomIconeLike === 'like2' ? '#0464FC' : 'rgb(98, 96, 96)'); //change la couleur de l'icone
  }

  const toucheLong = () => {
    boutonRef.current.measure((fx, fy, width, height, px, py) => {
      setPositionBouton({ x: px, y: py }); // position absolue sur l'écran
      setAfficheModal(true); //affiche la modal
    });
  }

  const toucheAfficheText = () => {
    setAfficheText(!afficheText);
    setAfficheVoirPlus(!afficheVoirPlus);
  }

  return (
    <View style={container.container}>

      {/* ------- pour facebook et les trois icones ---------------------------- */}
      <Facebook_troisIcones_components />


      {/* ------- pour les 6 boutons de menus (home, message, etc)---------------------------- */}
      <Boutons_menus_6_components />


      {/* ------- pour les boutons '+15' en rouge---------------------------- */}
      <TouchableOpacity style={{ position: 'absolute', top: 1 }}><Text style={bouton_menus_6.LeTexteRouge}>15+</Text></TouchableOpacity>
      <TouchableOpacity style={{ position: 'absolute', top: 1, }}><Text style={bouton_menus_6.LeTexteRouge2}>15+</Text></TouchableOpacity>


      {/* ------- pour le 1er tiret de separation---------------------------- */}
      <View style={les_tiret_separations.LeTireTSeparation1}></View>


      {/* ------- debut de scroll view---------------------------- */}
      <ScrollView style={scroll.LeScroll}>


        {/* ------- pour les profil, le text 'A quoi pensez vous', et le galerie 'photo'---------------------------- */}
        <Profil_et_aQuoiPensezVous_components />


        {/* ------- pour le 2e tiret de separation---------------------------- */}
        <View style={les_tiret_separations.LeTireTSeparation2}></View>


        {/* ------- pour les stories (dans ScrollView horizontale)---------------------------- */}
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>

          {/* ------- pour les stories---------------------------- */}
          <Stories_components />

        </ScrollView>

        {/* ------- pour le 3e tiret de separation---------------------------- */}
        <View style={les_tiret_separations.LeTireTSeparation3}></View>


        {/* ------- pour le profil du 1e publication---------------------------- */}
        <Profil_pub_1_components />

        <View>
          <TouchableOpacity><Text style={publications.LeTextIndication1}>💄Un regard qui veux tous dire</Text></TouchableOpacity>
        </View>

        <View style={publications.LeContenuPub1}>
          <TouchableOpacity><Image style={publications.LeImagePub1} source={require('./assets/pub1.jpg')}></Image></TouchableOpacity>
        </View>

        <View style={publications.LeReactionPub1}>
          <TouchableOpacity><AntDesign style={publications.LeJadore} name="heart" size={10} /></TouchableOpacity>
          <TouchableOpacity><AntDesign style={publications.LeJaime} name="like1" size={10} /></TouchableOpacity>
        </View>
        <Text style={publications.LeTextCommentaire}>10 commentaires</Text>

        <View style={publications.LeAjoutReactionPub1}>



          <TouchableOpacity ref={boutonRef} style={publications.LeReact} onPress={toucheRapide} onLongPress={toucheLong} delayLongPress={100}>
            <AntDesign name={nomIconeLike} color={couleurIconeApresClique} size={24} /><Text> 1,4 K</Text>
          </TouchableOpacity>

          {/*-----------------------Affichage Modal------------------------------------------------------------------------------- */}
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

          <TouchableOpacity style={publications.LeReact2}><EvilIcons name="comment" size={30} /><Text>10</Text></TouchableOpacity>
          <TouchableOpacity style={publications.LeReact3}><Fontisto name="whatsapp" size={24} /></TouchableOpacity>
          <TouchableOpacity style={publications.LeReact4}><FontAwesome name="share" size={24} /><Text> 6</Text></TouchableOpacity>
        </View>

        <View style={les_tiret_separations.LeTireTSeparation4}></View>

        <View style={publications.LePub2}>
          <TouchableOpacity><Image style={profil_et_aQuoiPensezVous.LeImageProfil} source={require('./assets/leBron.jpg')}></Image></TouchableOpacity>
          <TouchableOpacity><Text style={publications.LePub1Text}>Chirs Lauris
            <Text>😊 {"\n"}<Text style={publications.LePub1TextIntermediaire}>heureux, à</Text> lt Station {"\n"}Madagascar</Text>
            <Text style={publications.LePub1Text2}>{"\n"}47 min . <FontAwesome name="globe" color="rgb(151, 147, 147)" size={14} /></Text>
          </Text>
          </TouchableOpacity>
          <TouchableOpacity><Ionicons style={publications.LeBtnTroisPoints2} name="ellipsis-horizontal" color="rgb(166, 165, 165)" size={24} /></TouchableOpacity>
          <TouchableOpacity><AntDesign style={publications.LeBtnCroix2} name="close" color="rgb(150, 148, 148)" size={24} /></TouchableOpacity>
        </View>

        <View>
          <TouchableOpacity><Text style={publications.LeTextIndication1} onPress={toucheAfficheText}>💥 IL EST LÀ ! Le nouveau maillot sera prêt à enflammer la saiso
            {!afficheText && afficheVoirPlus && <Text>... <Text style={{ color: 'rgb(113, 112, 112)', display: 'none' }}> Voir Plus</Text></Text>}
            {afficheText && !afficheVoirPlus && <Text >n🔥 Des couleurs qui parlent. Un style qui frappe. Une équipe qui rêve plus grand. ⚽ Qui est prêt à le porter avec fierté ? #NouvelleSaison #NouveauMaillot
              #ToujoursPlusHaut</Text>}
          </Text></TouchableOpacity>
        </View>

        <View style={publications.LeContenuPub1}>
          <TouchableOpacity><Image style={publications.LeImagePub1} source={require('./assets/maillot.jpg')}></Image></TouchableOpacity>
        </View>

        <View style={publications.LeReactionPub1}>
          <TouchableOpacity><AntDesign style={publications.LeJadore} name="heart" size={10} /></TouchableOpacity>
          <TouchableOpacity><AntDesign style={publications.LeJaime} name="like1" size={10} /></TouchableOpacity>
        </View>
        <Text style={publications.LeTextCommentaire2}>537 commentaires</Text>

        <View style={publications.LeAjoutReactionPub1}>

          <TouchableOpacity ref={boutonRef} style={publications.LeReact} onPress={toucheRapide} onLongPress={toucheLong} delayLongPress={100}>
            <AntDesign name={nomIconeLike} color={couleurIconeApresClique} size={24} /><Text> 3,6 K</Text>
          </TouchableOpacity>

          <TouchableOpacity style={publications.LeReact2}><EvilIcons name="comment" size={30} /><Text>537</Text></TouchableOpacity>
          <TouchableOpacity style={publications.LeReact3}><Fontisto name="whatsapp" size={24} /></TouchableOpacity>
          <TouchableOpacity style={publications.LeReact4}><FontAwesome name="share" size={24} /><Text> 123</Text></TouchableOpacity>
        </View>

        <View style={les_tiret_separations.LeTireTSeparation4}></View>

        <Text style={profil_et_aQuoiPensezVous.LeTextPointVert}>.</Text>

      </ScrollView>
      <StatusBar style="auto" />
    </View >


  );
};
