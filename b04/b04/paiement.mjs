const payer = (montant, telephone) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof montant !== 'number' || montant <= 0) {
        reject(new Error('Montant invalide'));
        return;
      }
      if (telephone.length !== 8 || Number.isNaN(Number(telephone))) {
        reject(new Error('Numéro de téléphone invalide'));
        return;
      }
      resolve({
        statut: 'REUSSI',
        montant,
        telephone,
        reference: `OM-${Date.now()}`,
      });
    }, 2000);
  });


async function principal(){
    try {
        const recu = await payer(6500, '70123456');
        console.log('Paiement 1 en cours…');
        const texte = JSON.stringify(recu);
        console.log('Paiement réussi :', recu);
         } catch (erreur) {
    console.log('Échec :', erreur.message);
  }

    try { 
        const recu = await payer(0, '70123456');
        console.log('Paiement 2 en cours…');
         console.log('Paiement réussi :', recu);
  } catch (erreur) {
    console.log('Échec :', erreur.message);
  }
    try {
         const recu = await payer(900, '7012');
          console.log('Paiement 3 en cours…');
            console.log('Paiement réussi :', recu);
  } catch (erreur) {
    console.log('Échec :', erreur.message);
  }
}

principal();








