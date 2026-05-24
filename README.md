# MorseCodeWriter 📻

Um aplicativo móvel desenvolvido em React Native para codificação e decodificação de Código Morse em tempo real. O aplicativo utiliza módulos nativos customizados no Android para gerar frequências puras sem latência, além de sincronizar a transmissão visualmente na tela e via hardware com a lanterna do dispositivo.

---

## ✨ Funcionalidades

* **Texto ➔ Morse:** Digite qualquer texto alfanumérico e veja a conversão instantânea.
* **Morse ➔ Texto:** Decodificador integrado para traduzir Código Morse de volta para texto corrente.
* **Velocidade Dinâmica:** Slider de velocidade ajustável (0.1x até 4.0x) que recalcula milimetricamente o tempo de duração dos pontos, traços e intervalos padrão da IARU.
* **Transmissão em 3 Canais Simultâneos:**
    * **Ver na Tela:** Transmissão visual através de flashes rápidos na interface.
    * **Ouvir Som:** Oscilador de áudio nativo de baixa latência baseado no Android `AudioTrack`.
    * **Lanterna:** Disparo de pulsos de luz via hardware usando o flash da câmera.
* **Configuração de Áudio Personalizada:** Altere a frequência (Hz) e o formato da onda sonora (Senoidal, Quadrada ou Triangular).
* **Interface Segura:** Trava automática de inputs, abas e botões enquanto uma sequência de som está em reprodução para evitar estouro de buffer.

---

## 🛠️ Tecnologias e Arquitetura Nativa

* **Framework:** React Native (Interface e gerência de estado)
* **Ícones:** React Native Vector Icons (FontAwesome5)
* **Lanterna:** React Native Torch
* **Áudio Nativo (Android Java):** Ponte nativa (*Native Module*) criada sob medida utilizando a API `android.media.AudioTrack`. Em vez de instanciar arquivos estáticos ou recriar canais a cada pulso (o que causa o erro de *uninitialized AudioTrack*), o buffer mantém um stream contínuo que recebe as ondas sintéticas sob demanda.

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
Certifique-se de ter o ambiente de desenvolvimento Android configurado na sua máquina (Android Studio, SDK e variáveis de ambiente `$ANDROID_HOME`).

### Passos para Instalação

1.  **Clonar o repositório:**
    ```bash
    git clone [https://github.com/SEU_USUARIO/MorseCodeWriter.git](https://github.com/Math-1213/morse_code_writer_app.git)
    cd MorseCodeWriter
    ```

2.  **Instalar as dependências do projeto:**
    ```bash
    npm install
    ```

3.  **Limpar o cache do build do Android (Recomendado devido ao código Java customizado):**
    ```bash
    cd android
    ./gradlew clean
    cd ..
    ```

4.  **Iniciar o Metro Bundler:**
    ```bash
    npx react-native start --clear-cache
    ```

5.  **Compilar e rodar no dispositivo/emulador:**
    ```bash
    npx react-native run-android
    ```

---

## 📂 Estrutura de Arquivos Nativa Modificada

Para que o gerador de som funcione corretamente, os seguintes arquivos nativos foram adicionados/modificados no ambiente Android:

* `android/app/src/main/java/com/morsecodewriter/ToneGeneratorModule.java` — Gerencia o ciclo de vida do `AudioTrack` e calcula matematicamente as ondas PCM (sine, square, triangle).
* `android/app/src/main/java/com/morsecodewriter/ToneGeneratorPackage.java` — Registra o módulo no ecossistema do React Native.
* `android/app/src/main/java/com/morsecodewriter/MainApplication.kt` — Modificado em Kotlin para injetar o pacote na inicialização do app:
    ```kotlin
    override fun getPackages(): List<ReactPackage> {
        val packages = PackageList(this).packages.toMutableList()
        packages.add(ToneGeneratorPackage())
        return packages
    }
    ```

---

## 📝 Licença
Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.
