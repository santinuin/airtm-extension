import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Processor {
  value: string;
  label: string;
  isHeader?: boolean;
}

@Component({
  selector: 'app-popup',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './popup.component.html',
  styleUrl: './popup.component.css',
  standalone: true,
})
export class PopupComponent implements OnInit {
  botForm!: FormGroup;
  isActive = false;
  configurations: any[] = [];

  tipos = ['RETIRO', 'DEPOSITO'];

  procesadores: Processor[] = [
    { value: '', label: '-------VENEZUELA------------', isHeader: true },
    { value: 'Banco_Venezuela', label: 'Banco Venezuela' },
    { value: 'Banesco', label: 'Banesco' },
    { value: 'Mercantil', label: 'Mercantil' },
    { value: 'Provincial', label: 'Provincial' },
    { value: 'Venezuela', label: 'Venezuela' },
    { value: 'Bicentenario', label: 'Bicentenario' },
    { value: 'Occidental', label: 'Occidental' },
    { value: 'Exterior', label: 'Exterior' },
    { value: 'Fondo_comun', label: 'Fondo Común' },
    { value: 'Banplus', label: 'Banplus' },
    { value: 'Nacional_Credito', label: 'Nacional Crédito' },
    { value: 'Venezolano_Credito', label: 'Venezolano Crédito' },
    { value: '100_Banco', label: '100% Banco' },
    { value: 'Banco_activo', label: 'Banco Activo' },
    { value: 'Banco_del_Tesoro', label: 'Banco del Tesoro' },
    { value: 'Bancamiga', label: 'Bancamiga' },
    { value: 'Bancaribe', label: 'Bancaribe' },
    { value: 'Pagomovil', label: 'Pago Móvil' },
    { value: 'Sofitasa', label: 'Sofitasa' },
    { value: '', label: '------------------------------', isHeader: true },
    { value: 'Payeer', label: 'Payeer' },
    { value: 'Advcash', label: 'Advcash' },
    { value: 'Payoneer', label: 'Payoneer' },
    { value: 'Webmoney', label: 'Webmoney' },
    { value: 'Zelle', label: 'Zelle' },
    { value: 'Mony', label: 'Mony' },
    { value: 'Banesco_panama', label: 'Banesco Panamá' },
    { value: 'Mercantil_panama', label: 'Mercantil Panamá' },
    { value: 'Royal_bank', label: 'Royal Bank' },
    { value: 'Amerant_bank', label: 'Amerant Bank' },
    { value: 'Bank_of_America', label: 'Bank of America' },
    { value: 'JPMorgan_Chase', label: 'JPMorgan Chase' },
    { value: 'Paypal_15_o_menos', label: 'Paypal 15 o menos' },
    { value: 'Paypal_16_o_mas', label: 'Paypal 16 o más' },
    { value: 'Paypal_Premium', label: 'Paypal Premium' },
    { value: '', label: '--------ARGENTINA---------', isHeader: true },
    { value: 'Banco_Argentina', label: 'Banco Argentina' },
    { value: 'Uala', label: 'Ualá' },
    { value: 'Mercado_pago_arg', label: 'Mercado Pago' },
    { value: 'Prex', label: 'Prex' },
    { value: '', label: '--------CRIPTOMONEDAS----------', isHeader: true },
    { value: 'Bitcoin', label: 'Bitcoin' },
    { value: 'Ethereum', label: 'Ethereum' },
    { value: 'Tether', label: 'Tether (USDT)' },
    { value: 'BUSD', label: 'BUSD' },
    { value: 'Binance_coin', label: 'Binance Coin' },
    { value: '', label: '--------EXCHANGES----------', isHeader: true },
    { value: 'Kucoin', label: 'Kucoin' },
    { value: 'Bybit', label: 'Bybit' },
    { value: 'Okx', label: 'OKX' },
    { value: '', label: '--------TASAS----------', isHeader: true },
    { value: 'TASA-ARS', label: 'TASA-ARS' },
    { value: 'TASA-VES', label: 'TASA-VES' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.botForm = this.fb.group({
      cuenta: ['', Validators.required],
      tipo: ['RETIRO', Validators.required],
      procesador: ['', Validators.required],
      desde: ['', [Validators.required, Validators.pattern(/^[0-9]+(\.[0-9]+)?$/)]],
      hasta: ['', [Validators.required, Validators.pattern(/^[0-9]+(\.[0-9]+)?$/)]],
      rating: ['0', Validators.pattern(/^[0-9]{1,3}$/)],
      operaciones: ['0', Validators.pattern(/^[0-9]{1,3}$/)],
      verificado: ['']
    });
  }

  toggleBot(): void {
    this.isActive = !this.isActive;
    console.log('Bot estado:', this.isActive ? 'Encendido' : 'Apagado');
  }

  resetForm(): void {
    this.botForm.reset({
      cuenta: '',
      tipo: 'RETIRO',
      procesador: '',
      desde: '',
      hasta: '',
      rating: '0',
      operaciones: '0',
      verificado: ''
    });
  }

  addConfiguration(): void {
    if (this.botForm.valid) {
      const config = { ...this.botForm.value, id: Date.now() };
      this.configurations.push(config);
      console.log('Nueva configuración:', config);
      // Reset campos específicos después de agregar
      this.botForm.patchValue({
        desde: '',
        hasta: '',
        rating: '0',
        operaciones: '0',
        verificado: ''
      });
    } else {
      console.log('Formulario inválido');
    }
  }

  removeConfiguration(id: number): void {
    this.configurations = this.configurations.filter(config => config.id !== id);
  }

  sendData(): void {
    console.log('Enviando datos...');
    // Lógica para enviar datos al background script
  }

  checkStatus(): void {
    console.log('Verificando estado...');
    // Lógica para verificar estado
  }
}
