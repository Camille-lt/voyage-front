import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Indispensable pour lier le champ de recherche
import { Voyage } from './voyage.model';
import { VOYAGES } from './mock-voyage';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html', // Il cible bien ton fichier app.html
  styleUrl: './app.css'      // Il cible bien ton fichier app.css
})
export class AppComponent {
  title = 'VoyageX - Gestion de Catalogue';
  
  // Notre tableau de données brut importé du mock
  catalogueVoyages: Voyage[] = VOYAGES;
  
  // Variables d'état pour les filtres HTML
  rechercheDestination: string = '';
  uniquementDisponibles: boolean = false;

  // L'ALGORITHME DE FILTRAGE (Méthode de liste JS)
  get voyagesFiltres(): Voyage[] {
    return this.catalogueVoyages.filter(voyage => {
      // Étape A : Recherche textuelle insensible à la casse
      const matchDestination = voyage.destination.toLowerCase()
        .includes(this.rechercheDestination.toLowerCase().trim());
      
      // Étape B : Filtrage booléen
      const matchDispo = this.uniquementDisponibles ? voyage.disponible : true;
      
      return matchDestination && matchDispo;
    });
  }

  // Action au clic du bouton
  reserverVoyage(voyage: Voyage): void {
    if (voyage.disponible) {
      alert(`Félicitations ! Votre place pour ${voyage.destination} est réservée.`);
      voyage.disponible = false; // Modifie la donnée en temps réel
    }
  }
}