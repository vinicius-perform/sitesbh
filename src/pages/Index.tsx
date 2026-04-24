import { PageLayout } from "@/components/layout/PageLayout";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { Transformation } from "@/components/sections/Transformation";
import { Benefits } from "@/components/sections/Benefits";
import { Club } from "@/components/sections/Club";
import { Events } from "@/components/sections/Events";
import { MemberArea } from "@/components/sections/MemberArea";
import { FinalCTA } from "@/components/sections/FinalCTA";

const Index = () => (
  <PageLayout>
    <Hero />
    <SocialProof />
    <Transformation />
    <Benefits />
    <Club />
    <MemberArea />
    <Events />
    <FinalCTA />
  </PageLayout>
);

export default Index;
