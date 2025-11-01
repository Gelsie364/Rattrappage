// src/components/Icon.js
import React from 'react';
import { FontAwesome } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';

const iconLibraries = {
    FontAwesome,
    MaterialIcons,
    Ionicons,
    AntDesign,
    Entypo,
    Feather,
};

const Icon = ({ name, type = 'FontAwesome', size = 24, color = 'black', ...props }) => {
    const IconComponent = iconLibraries[type] || FontAwesome;
    return <IconComponent name={name} size={size} color={color} {...props} />;
};

export default Icon;
