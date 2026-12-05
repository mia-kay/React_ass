import { Component } from 'react';
import Title from './Title';
import Description from './Description';
import Image from './Image';

class SimpleCard extends Component {
  render() {
    const { title, description, imageUrl } = this.props;

    return (
      <article className="simple-card">
        <Image url={imageUrl} alt={title} />
        <div className="card-content">
          <Title text={title} />
          <Description text={description} />
        </div>
      </article>
    );
  }
}

export default SimpleCard;
