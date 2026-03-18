const btnCalcular = document.getElementById('btn-calcular')
const btnLimpiar  = document.getElementById('btn-limpiar')
const resultado   = document.getElementById('resultado')
const valorImc    = document.getElementById('valor-imc')
const categoria   = document.getElementById('categoria')
const descripcion = document.getElementById('descripcion')

btnCalcular.addEventListener('click', () => {

  const peso     = parseFloat(document.getElementById('peso').value)
  const alturaCm = parseFloat(document.getElementById('altura').value)

  // Validación: verificar que los datos sean números positivos
  if (isNaN(peso) || isNaN(alturaCm) || peso <= 0 || alturaCm <= 0) {
    alert('Por favor ingresa valores válidos en ambos campos.')
    return
  }

  // Convertir altura de cm a metros y calcular IMC
  const alturaM = alturaCm / 100
  const imc     = peso / (alturaM * alturaM)
  const imcStr  = imc.toFixed(2)

  // Determinar categoría según la OMS
  let cat  = ''
  let desc = ''

  if (imc < 18.5) {
    cat  = 'Bajo peso'
    desc = 'Tu peso es menor al recomendado para tu estatura.'
  } else if (imc < 25) {
    cat  = 'Peso normal'
    desc = 'Tu peso se encuentra dentro del rango saludable.'
  } else if (imc < 30) {
    cat  = 'Sobrepeso'
    desc = 'Tu peso está por encima del rango saludable.'
  } else if (imc < 35) {
    cat  = 'Obesidad grado I'
    desc = 'Se recomienda consultar con un médico.'
  } else {
    cat  = 'Obesidad grado II o superior'
    desc = 'Es importante consultar con un profesional de la salud.'
  }

  // Mostrar los resultados en pantalla
  valorImc.textContent    = `Tu IMC es: ${imcStr}`
  categoria.textContent   = cat
  descripcion.textContent = desc

  // Quitar clase oculto para mostrar el resultado y el botón de limpiar
  resultado.classList.remove('oculto')
  btnLimpiar.classList.remove('oculto')
  btnCalcular.classList.add('oculto')
})

btnLimpiar.addEventListener('click', () => {
  // Limpiar los inputs
  document.getElementById('peso').value   = ''
  document.getElementById('altura').value = ''

  // Ocultar resultado y restaurar botones
  resultado.classList.add('oculto')
  btnLimpiar.classList.add('oculto')
  btnCalcular.classList.remove('oculto')
})
