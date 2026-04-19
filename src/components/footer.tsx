import Nav from "@/components/nav";
const logoBlack = "/imgs/lumi_logo(black).png";

export default function Footer({className}: {className?: string}){
  return (
    <div className={className}>
      <div>
        <img src={logoBlack} alt="lumi logo" className="logo"/>
        <Nav variant="column"/>
        <hr />
        <div>
          <h4>Socials</h4>
          <div></div>
        </div>
        <div>
          <h4>Contact Us</h4>
          <div></div>
        </div>
      </div>
    </div>
  )
}