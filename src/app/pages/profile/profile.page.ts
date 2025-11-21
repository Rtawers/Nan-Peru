// En: src/app/pages/profile/profile.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ProfileService } from '../../core/services/profile.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ProfilePage implements OnInit {
  
  public profileData: any; // Variable para guardar todos los datos del perfil

  constructor(private profileService: ProfileService) { }

  ngOnInit() {
    this.profileService.getProfileData().subscribe(data => {
      this.profileData = data;
    });
  }
}