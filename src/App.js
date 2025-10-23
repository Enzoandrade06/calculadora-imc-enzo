import React, { useState } from 'react';

function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [unit, setUnit] = useState('metric');
  const [language, setLanguage] = useState('pt-br');

  const texts = {
    'pt-br': {
      title: 'Calculadora de IMC',
      weight: 'Peso',
      height: 'Altura', 
      calculate: 'Calcular IMC',
      result: 'Seu IMC é:',
      classification: 'Classificação:',
      underweight: 'Abaixo do peso',
      normal: 'Peso normal',
      overweight: 'Sobrepeso',
      obesity1: 'Obesidade Grau I',
      obesity2: 'Obesidade Grau II',
      obesity3: 'Obesidade Grau III',
      metric: 'Métrico',
      imperial: 'Imperial',
      kg: 'kg',
      cm: 'cm',
      lbs: 'lbs',
      ft: 'pés'
    },
    'eng': {
      title: 'BMI Calculator',
      weight: 'Weight',
      height: 'Height',
      calculate: 'Calculate BMI', 
      result: 'Your BMI is:',
      classification: 'Classification:',
      underweight: 'Underweight',
      normal: 'Normal weight',
      overweight: 'Overweight',
      obesity1: 'Obesity Grade I',
      obesity2: 'Obesity Grade II',
      obesity3: 'Obesity Grade III',
      metric: 'Metric',
      imperial: 'Imperial',
      kg: 'kg',
      cm: 'cm',
      lbs: 'lbs',
      ft: 'feet'
    }
  };

  const t = texts[language];

  const calculateBMI = () => {
    let weightNum = parseFloat(weight);
    let heightNum = parseFloat(height);

    if (isNaN(weightNum) || isNaN(heightNum) || weightNum <= 0 || heightNum <= 0) {
      alert(language === 'pt-br' ? 'Por favor, insira valores válidos!' : 'Please enter valid values!');
      return;
    }

    let bmiValue;

    if (unit === 'metric') {
      heightNum = heightNum / 100;
      bmiValue = weightNum / (heightNum * heightNum);
    } else {
      const feet = Math.floor(heightNum);
      const inches = (heightNum - feet) * 10;
      const totalInches = feet * 12 + inches;
      bmiValue = (weightNum / (totalInches * totalInches)) * 703;
    }

    setBmi(bmiValue.toFixed(2));
  };

  const getClassification = (bmiValue) => {
    if (bmiValue < 18.5) return t.underweight;
    if (bmiValue < 25) return t.normal;
    if (bmiValue < 30) return t.overweight;
    if (bmiValue < 35) return t.obesity1;
    if (bmiValue < 40) return t.obesity2;
    return t.obesity3;
  };

  const getBMIColor = (bmiValue) => {
    if (bmiValue < 18.5) return '#3b82f6';
    if (bmiValue < 25) return '#10b981';
    if (bmiValue < 30) return '#f59e0b';
    if (bmiValue < 35) return '#f97316';
    if (bmiValue < 40) return '#ef4444';
    return '#dc2626';
  };

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #dbeafe 0%, #dcfce7 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem'
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '1rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    padding: '2rem',
    maxWidth: '28rem',
    width: '100%'
  };

  const buttonStyle = (isActive) => ({
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    transition: 'all 0.3s',
    ...(isActive 
      ? { backgroundColor: '#10b981', color: 'white' }
      : { backgroundColor: '#e5e7eb', color: '#374151' }
    )
  });

  const calculateButtonStyle = {
    width: '100%',
    background: 'linear-gradient(135deg, #3b82f6 0%, #10b981 100%)',
    color: 'white',
    padding: '0.75rem',
    borderRadius: '0.5rem',
    fontWeight: 'bold',
    fontSize: '1.125rem',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '1rem'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1.5rem' }}>
            {t.title}
          </h1>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <button
              onClick={() => setLanguage('pt-br')}
              style={buttonStyle(language === 'pt-br')}
            >
              🇧🇷 PT-BR
            </button>
            <button
              onClick={() => setLanguage('eng')}
              style={buttonStyle(language === 'eng')}
            >
              🇺🇸 ENG
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <button
              onClick={() => setUnit('metric')}
              style={buttonStyle(unit === 'metric')}
            >
              📏 {t.metric}
            </button>
            <button
              onClick={() => setUnit('imperial')}
              style={buttonStyle(unit === 'imperial')}
            >
              📐 {t.imperial}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '1.125rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
              ⚖️ {t.weight} ({unit === 'metric' ? t.kg : t.lbs})
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={unit === 'metric' ? 'Ex: 70' : 'Ex: 150'}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '1.125rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
              📐 {t.height} ({unit === 'metric' ? t.cm : t.ft})
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder={unit === 'metric' ? 'Ex: 175' : 'Ex: 5.8'}
              style={inputStyle}
            />
            {unit === 'imperial' && (
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
                {language === 'pt-br' 
                  ? 'Use ponto decimal (ex: 5.8 para 5 pés 8 polegadas)' 
                  : 'Use decimal point (ex: 5.8 for 5 feet 8 inches)'}
              </p>
            )}
          </div>

          <button
            onClick={calculateBMI}
            style={calculateButtonStyle}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.background = 'linear-gradient(135deg, #1d4ed8 0%, #047857 100%)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.background = 'linear-gradient(135deg, #3b82f6 0%, #10b981 100%)';
            }}
          >
            🧮 {t.calculate}
          </button>

          {bmi && (
            <div style={{ 
              marginTop: '2rem', 
              padding: '1.5rem', 
              backgroundColor: '#f9fafb', 
              borderRadius: '0.5rem',
              border: '2px solid #bfdbfe'
            }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1rem', textAlign: 'center' }}>
                {t.result}
              </h3>
              <div style={{ textAlign: 'center' }}>
                <span style={{ 
                  fontSize: '2.25rem', 
                  fontWeight: 'bold', 
                  color: getBMIColor(parseFloat(bmi)) 
                }}>
                  {bmi}
                </span>
                <p style={{ fontSize: '1.125rem', fontWeight: '600', color: '#374151', marginTop: '0.5rem' }}>
                  {t.classification} <span style={{ color: getBMIColor(parseFloat(bmi)) }}>
                    {getClassification(parseFloat(bmi))}
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;