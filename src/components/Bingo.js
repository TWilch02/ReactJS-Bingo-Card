import React from 'react';
import './Bingo.css';

class Bingo extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      data: this.populateData(),
      card: []
    };

    this.state.card = this.populateCard();
  }

  populateData() {

    let data = [];

    for (let i = 1; i <= 75; i++) {
      data.push(i);
    }
    return data;
  }

  populateCard() {

    const numbers = this.state.data;
    let card = [];

    for (let row = 0; row < 5; row++) {

      let offset = row * 15;
      let colCount = 0;

      while (colCount < 5) {
        let idx = offset + Math.floor(Math.random() * 15);
        let value = numbers[idx];

        if (!card.includes(value)) {
          card.push(value);
          colCount++;
        }
      }

    }
    return card;
  }

  getNumber(idx) {

    const bingoCard = this.state.card;
    return bingoCard[idx];

  }

  render() {
    
    return (
      <div id="bingo-container">
        <div id="board">
          {[0, 1, 2, 3, 4].map(row => (
            <div className="row" key={row}>
              {[0, 1, 2, 3, 4].map(col => {
                const idx = row + col * 5;
                return (
                  <div className="bingo" key={col}>
                    <span>
                      {row === 2 && col === 2 ? 'FREE' : this.getNumber(idx)}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default Bingo;
