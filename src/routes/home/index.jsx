import { h, Component } from 'preact';
import { Link } from 'preact-router/match';

export default class Home extends Component {
  render() {

    const styles = {
      minHeight: '100vh',
      justifyContent: 'center',
      display: 'flex',
      alignItems: 'center',
      padding: '3rem 1.5rem'
    }

    return (
      <div style={styles} class="home">
        <div>
          <h1 class="title is-1">The Cheese Rules</h1>
          <p class="subtitle">a Michael Lowe preference project</p>
          <div class="field is-grouped">
            <p class="control">
              <Link href="/questions" class="button is-primary">Begin</Link>
            </p>
            <p class="control">
              <Link href="/rules" class="button">The rules</Link>
            </p>
            <p class="control">
              <a rel="noopener noreferrer" target="_blank" href="https://github.com/michael-lowe-nz/criteresDeFromage" class="button">wtf lol</a>
            </p>
          </div>
        </div>
      </div>
    );
  }
}
