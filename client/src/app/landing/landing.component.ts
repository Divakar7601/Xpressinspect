import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit {
  cols: number = 4;

  constructor(private router: Router) {}

  // 🧩 Responsive Material Grid Columns
  @HostListener('window:resize')
onResize() {
  const width = window.innerWidth;
  if (width < 600) this.cols = 1;
  else if (width < 1024) this.cols = 2;
  else this.cols = 4;
}


  ngOnInit(): void {
    this.onResize();
  }

  // 🧠 Feature Cards
  features = [
    { icon: 'schedule', title: 'Faster', desc: 'Automate manual tasks' },
    { icon: 'verified', title: 'Presice', desc: 'Reduce human error' },
    { icon: 'language', title: 'Scalable', desc: 'Global inspection bodies' },
    { icon: 'check_circle', title: 'Compliance Ready', desc: 'Consistent reporting' }
  ];

  // 🧠 Trust Points (optional secondary section)
  trust = [
    { icon: 'lock', text: 'Secure' },
    { icon: 'cloud_queue', text: 'Scalable' },
    { icon: 'verified_user', text: 'Reliable' }
  ];

  // 🔹 Navigation Function
  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
}
