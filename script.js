    document.addEventListener('DOMContentLoaded', () => {
        const grid = document.querySelector('.grid')
        const scoredisplay = document.getElementById('score')
        const crushSound = new Audio('./sound/s1.wav');
        const width = 8
        const squares = []
        let score = 0
        
    const toonCharacters = [
        "url('./image/doraemonin.png')",
        "url('./image/shinchanin.png')",
        "url('./image/dorain.png')",
        "url('./image/ninjain.png')",
        "url('./image/tomin.png')",
        "url('./image/oggyin.png')",
        "url('./image/motuin.png')",
        "url('./image/chottain.png')"
    ]


        // create board
        function createBoard() {
            for (let i = 0; i < width * width; i++) {
                const square = document.createElement('div')
                square.setAttribute('draggable', true)
                square.setAttribute('id', i)
                let randomColor = Math.floor(Math.random() * toonCharacters.length)
                square.style.backgroundImage = toonCharacters[randomColor]
                grid.appendChild(square)
                squares.push(square)
            }
        }
        createBoard()
        // drag the candies
        let colorBeingDragged
        let colorBeingReplaced
        let squareidBeingDragged
        let squareidBeingReplaced
        squares.forEach(square => square.addEventListener('dragstart', dragStart))
        squares.forEach(square => square.addEventListener('dragend', dragEnd))
        squares.forEach(square => square.addEventListener('dragover', dragOver))
        squares.forEach(square => square.addEventListener('dragenter', dragEnter))
        squares.forEach(square => square.addEventListener('dragleave', dragLeave))
        squares.forEach(square => square.addEventListener('drop', dragDrop))
        

        function dragStart() {
            colorBeingDragged = this.style.backgroundImage
            squareidBeingDragged = parseInt(this.id)
            console.log(colorBeingDragged)
            console.log(this.id,'dragstart')
        }
        function dragEnd() {
            console.log(this.id,'dragend')
        }
        function dragOver(e) {
            e.preventDefault()
            console.log(this.id,'dragover')
        }
        function dragEnter(e) {
            e.preventDefault()
            console.log(this.id,'dragenter')
        }
        function dragLeave() {
            console.log(this.id,'dragleave')
        }
        function dragDrop() {
            console.log(this.id,'drop')
            colorBeingReplaced = this.style.backgroundImage
            squareidBeingReplaced = parseInt(this.id)
            this.style.backgroundImage = colorBeingDragged
            squares[squareidBeingDragged].style.backgroundImage = colorBeingReplaced
        //what iS A VALID MOVE?
            let validMoves = [squareidBeingDragged -1, squareidBeingDragged -width, squareidBeingDragged +1, 
                squareidBeingDragged +width]
            let validMove = validMoves.includes(squareidBeingReplaced)
            if (validMove) {
                    squareidBeingReplaced = null
            } else if (squareidBeingReplaced && !validMove) {
                squares[squareidBeingReplaced].style.backgroundImage = colorBeingReplaced
                squares[squareidBeingDragged].style.backgroundImage = colorBeingDragged
            } else squares[squareidBeingDragged].style.backgroundImage = colorBeingDragged
    }
    //drop candies once some have been cleared 


    function movedown() {

        // Move candies down and fill empty spaces
        for (let column = 0; column < width; column++) {

            let writeRow = 7;

            // Start checking from the bottom row
            for (let row = 7; row >= 0; row--) {

                let currentIndex = row * width + column;

                // If the square contains a candy
                if (squares[currentIndex].style.backgroundImage !== '') {

                    let newIndex = writeRow * width + column;

                    // Move the candy down
                    if (currentIndex !== newIndex) {

                        squares[newIndex].style.backgroundImage =
                            squares[currentIndex].style.backgroundImage;

                        squares[currentIndex].style.backgroundImage = '';
                    }

                    writeRow--;
                }
            }

            // Refill all empty spaces at the top
            for (let row = writeRow; row >= 0; row--) {

                let randomColor = Math.floor(
                    Math.random() * toonCharacters.length
                );

                let index = row * width + column;

                squares[index].style.backgroundImage =
                    toonCharacters[randomColor];
            }
        }
    }

        
    // checking for matches

    //check for row of five
    function checkRowForfive() {
        for (i = 0; i < 60; i++) {

            let rowOffive = [i, i+1, i+2, i+3, i+4];

            let decidedColor = squares[i].style.backgroundImage;

            const isBlank = squares[i].style.backgroundImage === '';

            const notValid = [4,5,6,7,12,13,14,15,20,21,22,23,28,29,30,31,36,37,38,39,44,45,46,47,52,53,54,55];

            if (notValid.includes(i)) continue;

            if (rowOffive.every(index => squares[index].style.backgroundImage === decidedColor && !isBlank)) {

                crushSound.currentTime = 0;
                crushSound.play();

                score += 5;
                scoredisplay.innerHTML = score;

                rowOffive.forEach(index => {
                    squares[index].style.backgroundImage = '';
                });
            }
        }
    }

    checkRowForfive();
    // check for colomn of five
    function checkColumnForfive() {
        for (let i = 0; i < 32; i++) {

            let columnOffive = [i, i+width, i+width*2, i+width*3, i+width*4];

            let decidedColor = squares[i].style.backgroundImage;

            const isBlank = squares[i].style.backgroundImage === '';

            if (columnOffive.every(index => squares[index].style.backgroundImage === decidedColor && !isBlank)) {

                crushSound.currentTime = 0;
                crushSound.play();

                score += 5;
                scoredisplay.innerHTML = score;

                columnOffive.forEach(index => {
                    squares[index].style.backgroundImage = '';
                });
            }
        }
    }

    checkColumnForfive();


    // check for row of four
    function checkRowForfour() {
        for (i = 0; i < 61; i++) {
            let rowOffour = [i, i+1, i+2,i+3]
            let decidedColor = squares[i].style.backgroundImage
            const isBlank = squares[i].style.backgroundImage === ''
            const notValid = [5,6,7,13,14,15,21,22,23,29,30,31,37,38,39,45,46,47,53,54,55]
            if (notValid.includes(i)) continue




            if (rowOffour.every(index => squares[index].style.backgroundImage === decidedColor && !isBlank)) {
                crushSound.currentTime = 0;
                crushSound.play();
                score += 4
                scoredisplay.innerHTML= score
                rowOffour.forEach(index => {
                    squares[index].style.backgroundImage = ''
                })
            }

        }

    }
    checkRowForfour()


    // check for colomn of four
    function checkColumnForfour() {
        for (let i = 0; i < 40; i++) {
            let columnOffour = [i, i+width, i+width*2, i+width*3]
            let decidedColor = squares[i].style.backgroundImage
            const isBlank = squares[i].style.backgroundImage === ''
            if (columnOffour.every(index => squares[index].style.backgroundImage === decidedColor && !isBlank)) {
                crushSound.currentTime = 0;
                crushSound.play();
                score += 4
                scoredisplay.innerHTML= score
                columnOffour.forEach(index => {
                    squares[index].style.backgroundImage = ''
                })
            }

        }

    }
    checkColumnForfour()
    // check for row of three
    function checkRowForThree() {
        for (let i = 0; i < 62; i++) {
            let rowOfThree = [i, i+1, i+2]
            let decidedColor = squares[i].style.backgroundImage
            const isBlank = squares[i].style.backgroundImage === ''
            const notValid = [6,7,14,15,22,23,30,31,38,39,46,47,54,55]
            if (notValid.includes(i)) continue




            if (rowOfThree.every(index => squares[index].style.backgroundImage === decidedColor && !isBlank)) {
                crushSound.currentTime = 0;
                crushSound.play();
                score += 3
                scoredisplay.innerHTML= score
                rowOfThree.forEach(index => {
                    squares[index].style.backgroundImage = ''
                })
            }

        }

    }
    checkRowForThree()


    // check for colomn of three
    function checkColumnForThree() {
        for (let i = 0; i < 48; i++) {
            let columnOfThree = [i, i+width, i+width*2]
            let decidedColor = squares[i].style.backgroundImage
            const isBlank = squares[i].style.backgroundImage === ''
            if (columnOfThree.every(index => squares[index].style.backgroundImage === decidedColor && !isBlank)) {
                crushSound.currentTime = 0;
                crushSound.play();
                score += 3
                scoredisplay.innerHTML= score
                columnOfThree.forEach(index => {
                    squares[index].style.backgroundImage = ''
                })
            }

        }

    }
    checkColumnForThree()




    window.setInterval(function() {
        movedown()
        checkRowForfive()
        checkColumnForfive()
        checkRowForfour()
        checkColumnForfour()
        checkRowForThree()
        checkColumnForThree()

    }, 100)

    })

