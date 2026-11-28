/* Transcribed from Scanned Document 7.pdf. Each side reads left-to-right or top-to-bottom as printed.
   Objects with reading = best visual transcription still needing spelling confirmation; no fictional guests. */
(function(root){
const plan={
1:{top:['Pina','Polo','Nacho','Maye'],bottom:['Ricardo','Pichu','Gaby','Alfredo'],left:['Humberto','Cris'],right:['Quique','Mani']},
2:{top:['Maru','Zarco','Coqui','Eduardo'],bottom:['Caridad','Julio','Patita','Paty'],left:[],right:['Eugenia']},
3:{top:['Andrés','Paul','Rodrigo','Pablo','Raquel','José','Choco','Mima'],bottom:['Diego','Julia','Sofi','Raquel','Rafa','Alessa','María','Jaime'],left:['Fer','Pollo'],right:['Daniele']},
4:{top:['Braulio','Alonso','July','Mari'],bottom:['Ximena','Rodrigo','Gaby','Pancho'],left:['Sara'],right:['Paco']},
5:{top:['Elenita','Sergio','Stef','Jessi','Kevin','Romina','Klaus','Josea'],bottom:['Natalia','Maya','Gladys','Cocó','Alex','Heriberto','Alejandra','Bernardo'],left:['Jacinto','Ingrid'],right:['Etienne','Lila']},
6:{top:['Efrain','Cynthia','Ana','Rene'],bottom:['Paola','Víctor','Dani','Victoria'],left:['Jorge','Hector'],right:[]},
7:{top:['Lito','Caro','Daniel M','Seco'],bottom:['Diego','Kari','Fer','Ubaldo'],left:[],right:['Arthur','Bernie']}
};
const records=[];for(const [table,sides]of Object.entries(plan)){let seat=0;for(const side of ['top','bottom','left','right'])sides[side].forEach((entry,position)=>{const uncertain=typeof entry==='object';records.push({id:`${table}-${++seat}`,name:uncertain?entry.reading:entry,table:+table,seat,side,position:position+1,needsConfirmation:uncertain,source:'Scanned Document 7.pdf'})})}
const api={plan,records};if(typeof module!=='undefined')module.exports=api;else root.WeddingSeating=api;
})(typeof window!=='undefined'?window:globalThis);
