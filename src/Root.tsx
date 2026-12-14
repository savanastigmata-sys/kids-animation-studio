import React from 'react';
import {Composition} from 'remotion';
import {RabbitGarden} from './RabbitGarden';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="RabbitGarden"
      component={RabbitGarden}
      durationInFrames={900}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);