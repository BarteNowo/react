const produkty = [
  	{ id: 1, nazwa: "Bułka z serem", cena: 4.5, dostepny: true },
  	{ id: 2, nazwa: "Woda 0,5 l", cena: 3, dostepny: true },
  	{ id: 3, nazwa: "Baton zbożowy", cena: 3.5, dostepny: false },
  	{ id: 4, nazwa: "Sok jabłkowy", cena: 5, dostepny: true },
  	{ id: 5, nazwa: "Kanapka z szynką", cena: 8, dostepny: true },
  	{ id: 6, nazwa: "Drożdżówka", cena: 4, dostepny: false },
];

function Naglowek() {
	return( 
		<header>
			<h1>Sklepik szkolny</h1>
			<p>Wybierz coś na przerwę</p>
		</header>
	)
}

function Produkt( {nazwa, cena, dostepny} ) {
	return(
		<li>{nazwa}-{cena.toFixed(2)} zl - {dostepny ? "dostępny" : "brak"}</li>
	)
}

function ListaProduktow( {produkty} ) {
	return(
		<ul>
			{produkty.map((produkt) => (
				<Produkt key={produkt.id} nazwa={produkt.nazwa} cena={produkt.cena} dostepny={produkt.dostepny} />
			))}
		</ul>
	)
}

function App() {
	return(
		<div>
			<Naglowek />
			<ListaProduktow produkty={produkty}/>
			<ul>
				<Produkt nazwa="Test A" cena={5} dostepny={true}/>
				<Produkt nazwa="Test B" cena={7} dostepny={false}/>
			</ul>
		</div>
	)
}

export default App;