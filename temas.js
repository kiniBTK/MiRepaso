// Mi repaso · contenidos. Es el único archivo que hay que tocar para añadir temas.
/* =====================================================================
   CONTENIDOS
   Cada tema: id único, asignatura, titulo, examen (AAAA-MM-DD o null),
   anadido (AAAA-MM-DD) y la lista de ejercicios.
   Tipos de ejercicio:
   - test:     {t:'test', q, opciones:[...], ok:índice, pista?, explica?}
               (pon ___ en q para mostrar un hueco)
   - vf:       {t:'vf', q, ok:true|false, pista?, explica?}
   - parejas:  {t:'parejas', q, pares:[['a','b'],...]}
   - numero:   {t:'numero', q, ok:número, pista?}
   - problema: {t:'problema', titulo, historia, q, a, b, op:'+'|'−',
                pista, solucion, tipo?:'Faltan'|'Sobran'}
   ===================================================================== */
const TEMAS=[
{
  id:'mates-problemas-suma-resta',asignatura:'mates',titulo:'Problemas de sumar y restar',examen:null,anadido:'2026-12-01',
  ejercicios:[
   {t:'problema',titulo:'Botellas vacías',historia:'En la nevera hay 16 botellas. Siete están llenas y las demás están vacías.',q:'¿Cuántas botellas vacías hay?',a:16,b:7,op:'−',pista:'Quita del total las botellas llenas.',solucion:'Hay 9 botellas vacías.'},
   {t:'problema',titulo:'Botellas llenas',historia:'En la nevera hay 16 botellas y 5 están vacías.',q:'¿Cuántas botellas llenas hay?',a:16,b:5,op:'−',pista:'Quita del total las botellas vacías.',solucion:'Hay 11 botellas llenas.'},
   {t:'problema',titulo:'Leche y zumo',historia:'En la nevera hay 16 botellas de leche y 4 de zumo.',q:'¿Cuántas botellas hay en total?',a:16,b:4,op:'+',pista:'Junta los dos grupos de botellas.',solucion:'Hay 20 botellas.'},
   {t:'problema',titulo:'Partido de rugby',historia:'Dos jugadores consiguieron 38 puntos entre los dos. Uno consiguió 23.',q:'¿Cuántos puntos consiguió el otro?',a:38,b:23,op:'−',pista:'De los puntos totales, quita los del primer jugador.',solucion:'El otro jugador consiguió 15 puntos.'},
   {t:'problema',titulo:'En el teatro',historia:'En una obra actuaban 17 niños y niñas. Nueve eran niñas.',q:'¿Cuántos niños actuaban?',a:17,b:9,op:'−',pista:'Del total de participantes, quita las 9 niñas.',solucion:'Actuaban 8 niños.'},
   {t:'problema',titulo:'Manzanas para la macedonia',historia:'Hay 7 manzanas y se usan 4 para la macedonia.',q:'¿Cuántas manzanas quedan?',a:7,b:4,op:'−',pista:'Empieza con las manzanas que hay y quita las que se usan.',solucion:'Sobran 3 manzanas.',tipo:'Sobran'},
   {t:'problema',titulo:'Ciruelas para la macedonia',historia:'Hay 3 ciruelas y hacen falta 4 para la macedonia.',q:'¿Cuántas ciruelas hay que conseguir?',a:4,b:3,op:'−',pista:'Compara las 4 que hacen falta con las 3 que ya hay.',solucion:'Falta 1 ciruela.',tipo:'Faltan'},
   {t:'problema',titulo:'Colección de animales',historia:'Una colección tiene 93 figuritas. Ya tienes 29.',q:'¿Cuántas figuritas necesitas para completar la colección?',a:93,b:29,op:'−',pista:'Quita del total de la colección las que ya tienes.',solucion:'Faltan 64 figuritas.',tipo:'Faltan'},
   {t:'problema',titulo:'Un collar de bolitas',historia:'Tienes 50 bolitas y usas 34 para hacer un collar.',q:'¿Cuántas bolitas quedan?',a:50,b:34,op:'−',pista:'Quita las bolitas que usas de las que tenías al principio.',solucion:'Sobran 16 bolitas.',tipo:'Sobran'},
   {t:'problema',titulo:'Ahorrar para unos patines',historia:'Unos patines cuestan 98 euros. Ya tienes 75 euros ahorrados.',q:'¿Cuál es la diferencia entre el precio y tus ahorros?',a:98,b:75,op:'−',pista:'Compara lo que cuestan con lo que ya tienes.',solucion:'Faltan 23 euros.',tipo:'Faltan'},
   {t:'problema',titulo:'Llegan espectadores',historia:'En un torneo de tenis había 45 espectadores. Luego llegaron 12 más.',q:'¿Cuántos espectadores hay ahora?',a:45,b:12,op:'+',pista:'«Llegaron» indica que ahora hay más espectadores.',solucion:'Ahora hay 57 espectadores.'},
   {t:'problema',titulo:'Se van espectadores',historia:'En un torneo de tenis había 45 espectadores. Luego se fueron 12.',q:'¿Cuántos espectadores quedan?',a:45,b:12,op:'−',pista:'«Se fueron» indica que ahora hay menos espectadores.',solucion:'Quedan 33 espectadores.'},
   {t:'problema',titulo:'La carrera del cole',historia:'En una carrera, 57 personas del cole ya han cruzado la meta y 126 siguen corriendo.',q:'¿Cuántas personas del cole participan en total?',a:126,b:57,op:'+',pista:'Cuenta a quienes siguen corriendo y también a quienes ya han terminado.',solucion:'Participan 183 personas.'}
  ]
},{
  id:'nat-huesos',asignatura:'naturales',titulo:'Los huesos',examen:'2026-12-11',anadido:'2026-12-09',cuerpo:'esqueleto',
  ejercicios:[
   {t:'hueco',q:'En el interior de nuestro cuerpo se encuentran los ___.',ok:['huesos']},
   {t:'hueco',q:'Los huesos son rígidos y ___.',ok:['duros']},
   {t:'hueco',q:'Los huesos se unen entre sí en las ___.',ok:['articulaciones']},
   {t:'hueco',q:'El conjunto de todos los huesos forma el ___.',ok:['esqueleto']},
   {t:'hueco',q:'El esqueleto sostiene el ___ de nuestro cuerpo.',ok:['peso']},
   {t:'hueco',q:'El esqueleto protege el cerebro y el ___.',ok:['corazon']}
  ]
},{
  id:'nat-musculos',asignatura:'naturales',titulo:'Los músculos',examen:'2026-12-11',anadido:'2026-12-09',cuerpo:'musculos',
  ejercicios:[
   {t:'hueco',q:'Los músculos se encuentran bajo la ___.',ok:['piel']},
   {t:'hueco',q:'Los músculos recubren el esqueleto y dan ___ a nuestro cuerpo.',ok:['forma']},
   {t:'hueco',q:'Los músculos son blandos y ___.',ok:['flexibles','flexible']},
   {t:'hueco',q:'Los músculos tiran de los ___ y así movemos el cuerpo.',ok:['huesos']},
   {t:'hueco',q:'El músculo que se mueve en tu boca al hablar y masticar es la ___.',ok:['lengua']},
   {t:'hueco',q:'Los músculos de la ___ nos dejan hacer muecas.',ok:['cara']}
  ]
},{
  id:'nat-articulaciones',asignatura:'naturales',titulo:'Las articulaciones',examen:'2026-12-11',anadido:'2026-12-09',cuerpo:'articulaciones',
  ejercicios:[
   {t:'hueco',q:'Las articulaciones son lugares donde se unen dos o más ___.',ok:['huesos']},
   {t:'hueco',q:'Las articulaciones nos permiten ___.',ok:['movernos','doblarnos','mover','doblar']},
   {t:'hueco',q:'Los huesos se unen entre sí en las ___.',ok:['articulaciones']}
  ]
}
/* ---- Fin de contenidos. Los temas nuevos se añaden arriba de esta línea. ---- */
];
