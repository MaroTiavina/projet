import { Component } from '@angular/core';

@Component({
    selector: 'app-student-registrations',
    standalone: true,
    template: `<h2>Mes Inscriptions</h2><p>Liste de vos inscriptions et candidatures (En construction)</p>`
})
export class StudentRegistrationsComponent { }

@Component({
    selector: 'app-student-courses',
    standalone: true,
    template: `<h2>Mes Cours</h2><p>Accès à vos formations (En construction)</p>`
})
export class StudentCoursesComponent { }

@Component({
    selector: 'app-student-profile',
    standalone: true,
    template: `<h2>Mon Profil</h2><p>Gestion de votre profil étudiant (En construction)</p>`
})
export class StudentProfileComponent { }
