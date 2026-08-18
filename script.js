// Seleção dos elementos do HTML
const carTypeSelect = document.getElementById('car-type');
const serviceCheckboxes = document.querySelectorAll('.service');
const totalPriceElement = document.getElementById('total-price');
const whatsappBtn = document.getElementById('whatsapp-btn');

// Função para calcular o orçamento total
function calculateTotal() {
  let baseTotal = 0;

  // 1. Soma os valores dos serviços selecionados
  serviceCheckboxes.forEach(checkbox => {
    if (checkbox.checked) {
      baseTotal += parseFloat(checkbox.value);
    }
  });

  // 2. Multiplica pelo multiplicador do porte do veículo
  const carMultiplier = parseFloat(carTypeSelect.value);
  const finalTotal = baseTotal * carMultiplier;

  // 3. Atualiza o valor na tela formatado em Reais (R$)
  totalPriceElement.textContent = finalTotal.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  return finalTotal;
}

// Ouvintes de eventos (Escutam quando o usuário muda algo na tela)
carTypeSelect.addEventListener('change', calculateTotal);

serviceCheckboxes.forEach(checkbox => {
  checkbox.addEventListener('change', calculateTotal);
});

// Ação para enviar o orçamento no WhatsApp
whatsappBtn.addEventListener('click', () => {
  const total = calculateTotal();

  if (total === 0) {
    alert('Por favor, selecione ao menos um serviço para continuar.');
    return;
  }

  // Captura o nome do tipo de veículo selecionado
  const selectedCarName = carTypeSelect.options[carTypeSelect.selectedIndex].text;

  // Captura a lista de serviços marcados
  const selectedServices = [];
  serviceCheckboxes.forEach(checkbox => {
    if (checkbox.checked) {
      // Pega o texto da opção removendo o valor
      selectedServices.push(checkbox.parentElement.textContent.trim());
    }
  });

  // Monta a mensagem para o WhatsApp
  const message = `Olá! Gostaria de agendar um serviço:%0A` +
    `🚗 *Veículo:* ${selectedCarName}%0A` +
    `🛠️ *Serviços:* %0A- ${selectedServices.join('%0A- ')}%0A%0A` +
    `💰 *Valor Estimado:* ${totalPriceElement.textContent}`;

  // Seu número do WhatsApp com código do país (exemplo com DDD 11)
  const phoneNumber = '5511999999999'; 

  // Abre a conversa direto no WhatsApp
  window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
});