import MainLayout from '../layouts/MainLayout';
import autisticBackground from '../assets/img/autistic_background.jpg';
import autisticFriendGroup from '../assets/img/autistic_friend_group.jpg';
import prettoTongueOut from '../assets/img/pretto_tongue_out.jpg';

export default function PrettoFindsAFriend() {
  return (
    <MainLayout
      navbar={true}
      mainStyle={{
        backgroundImage: `url(${autisticBackground})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '400px 400px',
        minHeight: '100vh',
      }}
      containerStyle={{}}
    >
      <div className="flex flex-col justify-center items-center p-8 bg-color-main-overlay">
        <h1 className="text-6xl font-serif font-extrabold text-color-main mb-8 text-center">
          Pretto Finds a Friend
        </h1>

        <p className="text-xl font-sans font-bold text-color-main mb-6 text-center leading-relaxed max-w-4xl">
        Pretto was a man of singular focus and zero chill. While other people made friends through casual conversation and shared interests, Pretto preferred to info-dump about military vehicles for forty-five uninterrupted minutes, maintaining eye contact that could only be described as "aggressively sincere." Social cues bounced off him like rubber bullets off a tank—which, incidentally, he could tell you everything about. His attempts at small talk were legendary: "Nice weather" somehow always became a twenty-minute lecture on barometric pressure's effect on artillery trajectories. People didn't dislike him; they just needed a nap after talking to him.
        </p>

        <img
          src={autisticFriendGroup}
          alt="Autistic friend group"
          className="max-w-125 w-full h-auto rounded-2xl mb-8"
        />

        <p className="text-xl font-sans font-bold text-color-main mb-6 text-center leading-relaxed max-w-4xl">
        Then came EBOLC, where Pretto discovered his people—a glorious band of fellow weirdos who also thought maintaining eye contact was optional and that sticking your tongue out was a perfectly valid greeting. The first time someone responded to his tongue-out with an equally committed tongue-out, it was like two ships passing in the night and deciding to be absolute goofballs together instead. They communicated in a language of bizarre facial expressions, obscure references, and comfortable silences that would make normal people deeply uncomfortable.
        </p>

        <p className="text-xl font-sans font-bold text-color-main mb-6 text-center leading-relaxed max-w-4xl">
        Pretto had finally found his tribe: a bunch of lieutenants who thought social norms were merely suggestions and that friendship was best sealed with the maturity of kindergarteners. They were all gloriously, unapologetically themselves—and honestly? The Army never stood a chance.
        </p>

        <img
          src={prettoTongueOut}
          alt="Pretto with tongue out"
          className="max-w-125 w-full h-auto rounded-2xl"
        />
      </div>
    </MainLayout>
  );
}
