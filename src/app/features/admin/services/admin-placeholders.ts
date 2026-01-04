import { Component } from '@angular/core';

@Component({
    selector: 'app-admin-users',
    standalone: true,
    template: `<h2>Gestion des Utilisateurs</h2><p>Liste et gestion des utilisateurs de la plateforme (En construction)</p>`
})
export class AdminUsersComponent { }

@Component({
    selector: 'app-admin-establishments',
    standalone: true,
    template: `<h2>Gestion des Établissements</h2><p>Validation et modération des établissements (En construction)</p>`
})
export class AdminEstablishmentsComponent { }

@Component({
    selector: 'app-admin-statistics',
    standalone: true,
    template: `<h2>Statistiques Avancées</h2><p>Rapports et analyses détaillées (En construction)</p>`
})
export class AdminStatisticsComponent { }

@Component({
    selector: 'app-admin-settings',
    standalone: true,
    template: `<h2>Paramètres Système</h2><p>Configuration de la plateforme (En construction)</p>`
})
export class AdminSettingsComponent { }
