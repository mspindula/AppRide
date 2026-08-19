# 🚴 Ride App

Aplicação web para monitoramento e registro de corridas utilizando geolocalização em tempo real.

O **Ride App** permite iniciar uma corrida, acompanhar a velocidade instantaneamente, registrar a rota através do GPS e consultar posteriormente os detalhes de cada atividade, incluindo mapa, distância, duração e velocidade máxima.



**badges de tecnologias:**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
---

## 📸 Preview



![Ride App Preview](./assets/app1.png)
![Ride App Preview](./assets/app2.png)
![Ride App Preview](./assets/app3.png)

---

## ✨ Funcionalidades

- 📍 Rastreamento da localização através do GPS
- 🚴 Registro das posições durante a corrida
- ⚡ Velocidade em tempo real
- ⏱️ Cronômetro da corrida em tempo real
- 📏 Cálculo da distância percorrida
- 🗺️ Visualização da rota no mapa
- 🏁 Identificação do início e final da corrida
- 📊 Velocidade máxima registrada
- 📅 Data e horário da atividade
- 📝 Histórico de corridas
- 🔎 Visualização detalhada de cada corrida
- 🗑️ Exclusão de corridas
- 💾 Persistência dos dados utilizando LocalStorage
- 📱 Interface responsiva

---

## 🛠️ Tecnologias utilizadas

### Front-end

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons

### APIs e bibliotecas

- [Leaflet](https://leafletjs.com/) — mapas e visualização das rotas
- OpenStreetMap — dados dos mapas
- BigDataCloud Reverse Geocoding API — identificação da localização

### Armazenamento

- LocalStorage API

---

## 🧠 Como funciona

O fluxo principal da aplicação é dividido em três etapas:

## 🧠 Como funciona

| Etapa | Processo | Descrição |
|---|---|---|
| **1** | 🚴 Iniciar corrida | O usuário inicia uma nova atividade. |
| **2** | 📍 GPS / Browser | A aplicação utiliza `navigator.geolocation` para obter a localização do dispositivo. |
| **3** | 📡 Registro em tempo real | As posições, velocidade, altitude e demais informações do GPS são registradas durante a corrida. |
| **4** | 💾 LocalStorage | Os dados da atividade são armazenados localmente no navegador. |
| **5** | 📋 Histórico | A corrida finalizada aparece automaticamente no histórico de atividades. |
| **6** | 🗺️ Detalhes | O usuário pode abrir uma corrida e visualizar o mapa, trajeto, distância, duração e velocidade máxima. |
