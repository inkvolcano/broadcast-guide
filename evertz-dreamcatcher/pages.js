/* Two guides. 1-71: file page of the DreamCatcher Installation Guide v1.5 (printed page + 8). 1000 + n: file page n of the DC-ONE Operation Guide v1.0 (printed page + 4). */
const DC_I = 'https://www.easymanua.ls/evertz/dreamcatcher/manual', DC_O = 'https://evertz.com/resources/manuals/?id=661';
const DC_U = p => p > 1000 ? DC_O + '#page=' + (p - 1000) : DC_I + '?p=' + p, DC_L = p => p > 1000 ? 'DC-ONE guide, page ' + (p - 1004) : 'installation guide, page ' + (p > 8 ? p - 8 : p);
